import {expect, test} from 'bun:test';
import {assignTask, decideProposal, submitProposal} from '../src/liputan.js';
import {updateTask} from '../src/model.js';
import {createTasks} from '../src/demo-workspace.js';
import {notificationsFor, markNotificationRead} from '../src/notifications.js';

test('notifikasi mengikuti akses dan status baca terpisah untuk tiap profil', () => {
  const data = new Map();
  const storage = {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v)};
  const list = (tasks,who) => notificationsFor(tasks,who,'2026-12-03',storage);
  const row = decideProposal(submitProposal('nayu','Pasar','Wawancara'),'widi','approved','Lanjut');
  let tasks = assignTask(row,'widi',{id:'liput',title:'Naskah pasar',owner:'resti',output:'Naskah',due:'2026-12-03',time:'13:00',kind:'naskah'}).project.tasks;
  const act = (actor,action,info,at) => { tasks = updateTask(tasks,actor,'liput',action,info,'Naskah pasar', '',at); };
  const assignment = list(tasks,'resti')[0];
  expect(assignment.title).toBe('Penugasan baru');
  markNotificationRead('resti',assignment.id,storage);
  expect(list(tasks,'resti')[0].read).toBe(true);
  act('resti','submit','Kiriman satu',101);
  expect(list(tasks,'widi')[0].title).toBe('Kiriman hasil');
  act('widi','revise','Tulis tanggal',102);
  act('resti','submit','Kiriman dua',103);
  act('widi','approve','Siap',104);
  act('widi','publication',{mode:'new',id:'artikel',channel:'Website',format:'Artikel',title:'Pasar',target:'2026-12-03',version:2},105);
  act('widi','publication',{mode:'publish',id:'artikel',revision:1,date:'2020-01-01',url:'https://example.com',version:2},106);
  expect(list(tasks,'resti').find(n=>n.at===102)?.body).toBe('Tulis tanggal');
  expect(list(tasks,'widi').filter(n=>n.title==='Kiriman hasil')).toHaveLength(2);
  const publication = list(tasks,'widi').find(n=>n.title==='Produk terbit');
  markNotificationRead('widi',publication.id,storage);
  expect(list(tasks,'resti').find(n=>n.id===publication.id)?.read).toBe(false);
  expect(list(tasks,'gigih')).toEqual([]);
  const shared = tasks.map(t=>({...t,sharedWith:['gigih']}));
  expect(list(shared,'gigih').map(n=>n.title)).toEqual(['Produk terbit']);
  expect(list(tasks,'gigih')).toEqual([]);
});

test('identitas pemberitahuan contoh tetap sama setelah pemeriksaan', () => {
  const storage={getItem:()=>null};
  const day='2026-12-03';
  const tasks=createTasks(day);
  const before=notificationsFor(tasks,'widi',day,storage);
  const after=updateTask(tasks,'widi','naskah-buku','revise','Tambahkan kutipan.',undefined,'',123);
  expect(notificationsFor(after,'widi',day,storage).map(n=>n.id).sort()).toEqual(before.map(n=>n.id).sort());
});
