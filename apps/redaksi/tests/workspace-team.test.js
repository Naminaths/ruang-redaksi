import {afterEach, beforeEach, expect, test} from 'bun:test';
import {Database} from 'bun:sqlite';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createWorkspace} from '../server/workspace.js';

let dir, db, handle, active;
function openDatabase() {
  db = new Database(join(dir, 'team.sqlite'));
  handle = createWorkspace(db, {activeMemberIds:() => active});
}

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'redaksi-workspace-'));
  active = ['widi','resti','nayu','gigih'];
  openDatabase();
});
afterEach(() => { db.close(); rmSync(dir, {recursive:true, force:true}); });

async function call(member, path, data) {
  const options = data === undefined ? {} : {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)};
  return handle(new Request('http://localhost' + path, options), path, member);
}
async function save(member, path, data) {
  const response = await call(member, path, data);
  if (!response.ok) throw Error(response.status + ' ' + await response.text());
}
async function read(member) {
  const response = await call(member, '/api/workspace');
  expect(response.status).toBe(200);
  return response.json();
}
const proposal = {id:'pasar', title:'Liputan pasar', reason:'Rencana internal pengusul.'};
const field = {id:'wawancara',title:'Wawancara',owner:'resti',kind:'lapangan',output:'Bahan wawancara',due:'2026-12-10',time:'12:00',allocations:['2026-12-09']};

async function approvedProject() {
  await save('resti', '/api/proposals', proposal);
  await save('widi', '/api/proposals/pasar/decision', {status:'approved',note:'Catatan keputusan internal.'});
}

test('dua sesi mendapat proyek bersama dari basis kosong dan penyimpanan tetap ada setelah server dibuka lagi', async () => {
  expect((await read('widi')).rows).toEqual([]);
  await save('resti','/api/proposals', {...proposal, author:'widi', status:'approved'});
  await save('resti','/api/proposals', proposal);
  expect((await read('widi')).rows).toMatchObject([{author:'resti',status:'pending',title:proposal.title}]);
  expect((await read('gigih')).rows).toEqual([]);
  expect((await call('resti','/api/proposals/pasar/decision',{status:'approved', note:'Coba sendiri.'})).status).toBe(403);
  await approvedProject();
  await save('widi','/api/proposals/pasar/tasks', field);
  await save('widi','/api/proposals/pasar/tasks', field);
  await save('widi','/api/proposals/pasar/tasks', {...field,id:'artikel',title:'Artikel',owner:'nayu',kind:'naskah'});

  db.close();
  openDatabase();
  const [widi, resti, nayu] = await Promise.all(['widi','resti','nayu'].map(read));
  expect(widi.rows[0].project.tasks).toHaveLength(2);
  expect(resti.rows[0].project.tasks.map(t => t.id)).toEqual(['wawancara']);
  expect(nayu.rows[0].project.tasks.map(t => t.id)).toEqual(['artikel']);
  expect(nayu.rows[0].note).toBeUndefined();
  expect(nayu.rows[0].reason).toBeUndefined();
  expect(resti.rows[0].note).toBe('Catatan keputusan internal.');
  expect((await read('gigih')).rows).toEqual([]);
});

test('izin dan versi diperiksa lagi pada setiap perubahan hasil, publikasi, target dan notifikasi', async () => {
  await approvedProject();
  await save('widi','/api/proposals/pasar/tasks', {...field,id:'artikel',kind:'naskah',owner:'nayu'});
  const path = '/api/tasks/artikel/action';
  const submit = {action:'submit',status:'active',version:1,text:'Ringkasan versi 1',manuscript:'Naskah selesai'};
  expect((await call('resti',path,submit)).status).toBe(404);
  expect((await call('nayu',path,{...submit,action:'approve'})).status).toBe(403);
  await save('nayu',path,submit);
  expect((await call('nayu',path,submit)).status).toBe(409);
  await save('widi',path,{action:'approve',status:'review',version:1,text:'Disetujui'});
  await save('widi',path,{action:'publication',status:'active',version:1,text:{
    mode:'new',id:'web',version:1,title:'Berita pasar',channel:'Website',format:'Artikel',target:'2026-12-10',
  }});
  const task = (await read('widi')).rows[0].project.tasks[0];
  expect(task.submissions[0].review.author).toBe('widi');
  expect(task.products[0].channel).toBe('Website');
  await save('widi', path, {action:'publication', status:'active', version:1, text:{
    mode:'publish', id:'web', version:1, revision:1, date:'2020-01-01', url:'https://contoh.id/pasar',
  }});
  expect((await read('widi')).rows[0].project.tasks[0].status).toBe('done');
  // A workspace saved before automatic completion still contains the old status.
  db.run("UPDATE editorial_tasks SET body = json_set(body, '$.status', 'active') WHERE id = 'artikel'");
  db.close();
  openDatabase();
  expect((await read('nayu')).rows[0].project.tasks[0].status).toBe('done');
  expect((await call('nayu',path,submit)).status).toBe(409);
  await save('widi',path,{action:'publication',status:'done',version:1,text:{
    mode:'new',id:'ig',version:1,title:'Foto pasar',channel:'Instagram',format:'Foto',target:'2026-12-10',
  }});
  expect((await read('nayu')).rows[0].project.tasks[0].status).toBe('active');
  expect((await call('resti','/api/notifications/read',{id:'artikel:assign'})).status).toBe(404);
  await save('nayu','/api/notifications/read',{id:'artikel:assign'});
  expect((await read('nayu')).readIds).toEqual(['artikel:assign']);
  expect((await read('resti')).readIds).toEqual([]);
  expect((await read('widi')).readIds).toEqual([]);
  const goal = {week:'2026-12-07',title:'Produk terbit',amount:'4',unit:'artikel',note:''};
  expect((await call('resti','/api/goals',goal)).status).toBe(403);
  expect((await call('widi','/api/goals',{...goal,amount:'Infinity'})).status).toBe(400);
  await save('widi','/api/goals',goal);
  expect((await read('widi')).goals[0].amount).toBe(4);
  expect((await read('nayu')).goals).toEqual([]);
});

test('keanggotaan aktif diwajibkan untuk membaca, mengirim dan menerima penugasan', async () => {
  expect((await call(null,'/api/workspace')).status).toBe(401);
  await approvedProject();
  active = ['widi','gigih'];
  expect((await call('resti','/api/workspace')).status).toBe(403);
  expect((await call('resti','/api/proposals',proposal)).status).toBe(403);
  expect((await call('widi','/api/proposals/pasar/tasks',field)).status).toBe(400);
  expect((await read('widi')).memberIds).toEqual(active);
  expect((await read('widi')).rows[0].project.tasks).toEqual([]);
});

test('versi naskah menyimpan format, memvalidasi tautan, dan mengenali pengiriman ulang', async () => {
  await approvedProject();
  await save('widi','/api/proposals/pasar/tasks', {...field,id:'artikel',kind:'naskah',owner:'nayu'});
  const path = '/api/tasks/artikel/action';
  const heading = {type:'heading',attrs:{level:2},content:[{type:'text',text:'Berita pasar',marks:[{type:'bold'}]}]};
  const paragraph = {type:'paragraph',content:[{type:'text',text:'Sumber',marks:[{type:'link',attrs:{href:'https://example.org'}}]}]};
  const manuscript = {type:'doc',content:[heading,paragraph]};
  const data = {requestId:'artikel-1',action:'submit',status:'active',version:1,text:'Versi pertama',manuscript};
  const invalid = structuredClone(manuscript);
  invalid.content[1].content[0].marks[0].attrs.href = 'http://example.org';
  expect((await call('nayu',path,{...data,manuscript:invalid})).status).toBe(400);
  expect((await call('nayu',path,{...data,manuscript:{type:'doc',content:[{type:'paragraph'}]}})).status).toBe(400);
  await save('nayu',path,data);
  await save('nayu',path,data);
  const revised = structuredClone(manuscript);
  revised.content[0].content[0].marks = [{type:'italic'}];
  expect((await call('nayu',path,{...data,manuscript:revised})).status).toBe(409);
  await save('widi',path,{action:'revise',status:'review',version:1,text:'Ubah format judul'});
  await save('nayu',path,{...data,requestId:'artikel-2',status:'revision',manuscript:revised});
  const task = (await read('widi')).rows[0].project.tasks[0];
  expect(task.submissions.map(row=>row.manuscriptDoc)).toEqual([manuscript,revised]);
  expect(task.manuscriptDoc).toEqual(revised);
  expect(task.manuscript).toBe('Berita pasar\nSumber');
});

test('pengulangan simpan progres setelah respons hilang hanya mencatat satu perubahan', async () => {
  await approvedProject();
  await save('widi','/api/proposals/pasar/tasks', field);
  const path = '/api/tasks/wawancara/action';
  const data = {requestId:'progres-1', action:'progress', version:1, status:'active', text:'Wawancara selesai'};
  await save('resti',path,data);
  const before = (await read('resti')).rows[0].project.tasks[0].notes;
  await save('resti',path,data);
  expect((await read('resti')).rows[0].project.tasks[0].notes).toEqual(before);
  expect((await call('resti',path,{...data,text:'Catatan berbeda'})).status).toBe(409);
});
