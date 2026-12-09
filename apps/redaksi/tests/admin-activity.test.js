import {expect, test} from 'bun:test';
import {createApi} from '../server/api.js';
import {openTeamDatabase} from '../server/database.js';
import {createActivityReader} from '../server/activity.js';
import {createWorkspace} from '../server/workspace.js';

test('hanya Admin melihat aktivitas tim, ringkasan global dan 30 peristiwa terbaru per pelaku', async () => {
  const db = openTeamDatabase(':memory:');
  const origin = 'https://redaksi.test';
  const adminEmail = 'timitpandanganjogja@gmail.com';
  const api = createApi(db, {origins:[origin], clientId:'test', verifyToken:token => {
    const [nonce, email] = token.split('|');
    return {sub:email, email, email_verified:true, nonce};
  }});
  const call = (route, cookie = '', data) => api(new Request(origin + '/api/' + route, {
    method: data === undefined ? 'GET' : 'POST', headers:{origin, cookie, 'Content-Type':'application/json'},
    body: data === undefined ? undefined : JSON.stringify(data),
  }));
  const write = async (route, cookie, data) => {
    const response = await call(route, cookie, data);
    if (!response.ok) throw Error(await response.text());
  };
  const cookieOf = response => response.headers.getSetCookie()[0].split(';')[0];
  async function login(email) {
    const session = await call('session');
    const {nonce} = await session.json();
    return cookieOf(await call('login', cookieOf(session), {credential:nonce + '|' + email}));
  }
  try {
    const owner = await login(adminEmail);
    const resti = await login('resti@example.test');
    const widi = await login('widi@example.test');
    const delegated = await login('delegasi@example.test');
    const registry = await (await call('admin/accounts',owner)).json();
    for (const person of ['widi','resti']) {
      const account = registry.accounts.find(row => row.email === person + '@example.test');
      await write('admin/accounts', owner, {id:account.id, memberId:person});
    }
    db.query('UPDATE google_accounts SET is_admin=1 WHERE email=?').run('delegasi@example.test');
    expect((await call('admin/activity')).status).toBe(401);
    for (const cookie of [widi,resti,delegated]) expect((await call('admin/activity',cookie)).status).toBe(403);
    expect((await call('admin/activity',owner,{})).status).toBe(405);
    expect((await call('admin/activity?member=invalid',owner)).status).toBe(400);
    expect((await call('workspace',owner)).status).toBe(401);
    const get = async (member = '') => (await call('admin/activity' + (member ? '?member=' + member : ''), owner)).json();
    expect(await get()).toEqual({summary:{pendingProposals:0,openTasks:0,publishedProducts:0},events:[]});

    const proposal = {id:'pasar',title:'Liputan pasar',reason:'rahasia alasan'};
    await write('proposals', resti, proposal);
    await write('proposals', resti, proposal);
    const decision = {status:'approved',note:'rahasia keputusan'};
    await write('proposals/pasar/decision', widi, decision);
    await write('proposals/pasar/decision', widi, decision);
    const task = {id:'artikel',title:'Naskah liputan',owner:'resti',kind:'naskah',output:'rahasia arahan',due:'2026-12-10',time:'15:00'};
    await write('proposals/pasar/tasks', widi, task);
    await write('proposals/pasar/tasks', widi, task);
    const action = (cookie, action, status = 'active', extra = {}) =>
      write('tasks/artikel/action', cookie, {version:1, status, action, text:'rahasia catatan', ...extra});
    await action(resti, 'progress');
    await action(resti, 'block');
    await action(widi, 'unblock');
    await action(resti, 'submit','active',{manuscript:'rahasia naskah',link:'https://rahasia.test'});
    await action(widi, 'revise','review');
    await action(resti, 'submit','revision');
    await action(widi, 'approve','review',{version:2});
    const product = {mode:'new',id:'web',version:2,channel:'Website',format:'Artikel',title:'Berita pasar',target:'2026-12-10'};
    await action(widi,'publication','active',{version:2,text:product});
    await action(widi,'publication','active',{version:2,text:{...product,mode:'edit',revision:1}});
    await action(widi,'publication','active',{version:2,text:{id:'web',mode:'publish',version:2,
      revision:2,date:'2025-01-01',url:'https://rahasia.test/terbit'}});
    await write('goals',widi,{week:'2026-12-07',title:'Artikel pekanan',unit:'artikel',amount:2,note:'rahasia target'});

    const result = await get();
    expect(result.summary).toEqual({pendingProposals:0,openTasks:0,publishedProducts:1});
    expect(result.events.map(row => row.action)).toEqual([
      'memperbarui target pekanan','mencatat produk tayang','mengubah jadwal produk','menjadwalkan produk',
      'menyetujui hasil','mengirim hasil','meminta revisi','mengirim hasil','menyelesaikan hambatan',
      'melaporkan hambatan','memperbarui progres','memberikan tugas','menyetujui usulan','mengajukan liputan',
    ]);
    expect(result.events[1].title).toBe('Berita pasar');
    expect(new Set(result.events.map(event => event.id)).size).toBe(result.events.length);
    expect(result.events.every(event => Object.keys(event).sort().join(',') === 'action,actor,at,id,title')).toBe(true);
    expect(JSON.stringify(result)).not.toContain('rahasia');
    const restiEvents = (await get('resti')).events;
    expect(restiEvents).toHaveLength(5);
    expect(restiEvents.every(item => item.actor === 'resti')).toBe(true);
    for (let i = 0; i < 33; i++) await write('proposals', widi, {...proposal, id:'usulan-' + i});
    const latest = await get();
    expect(latest.events).toHaveLength(30);
    expect(latest.events.every((item,index,all) => !index || all[index-1].at >= item.at)).toBe(true);
    expect((await get('resti')).events).toEqual(restiEvents);
    expect((await get('gigih')).summary.pendingProposals).toBe(33);
    expect((await get('gigih')).events).toEqual([]);
  } finally { db.close(); }
});

test('riwayat lama hanya diimpor sekali dari aksi dengan waktu tercatat', () => {
  const db = openTeamDatabase(':memory:');
  try {
    db.exec(`CREATE TABLE editorial_proposals(id TEXT PRIMARY KEY,author TEXT,at INTEGER,body TEXT);
      CREATE TABLE editorial_tasks(id TEXT PRIMARY KEY,proposal TEXT,owner TEXT,body TEXT);`);
    const proposal = {author:'resti',title:'Liputan lama',status:'rejected',at:10,reviewer:'widi',decidedAt:20};
    db.query('INSERT INTO editorial_proposals VALUES(?,?,?,?)').run('old','resti',10,JSON.stringify(proposal));
    const task = {title:'Tugas arsip',status:'done',assignedAt:30, notes:[{author:'resti',text:'rahasia hambatan lama'}],
      submissions:[{author:'resti',at:40,review:{author:'widi',decision:'approve',at:50}},
        {author:'resti',summary:'tanggal belum tersedia'}],
      products:[{title:'Produk arsip',published:{at:60}},{title:'Tanpa waktu',published:{date:'2025-01-03'}}]};
    db.query('INSERT INTO editorial_tasks VALUES(?,?,?,?)').run('task','old','resti',JSON.stringify(task));
    createWorkspace(db,{activeMemberIds:() => []});
    const read = createActivityReader(db);
    const before = read(null);
    expect(before.events.map(row => row.at)).toEqual([60,50,40,30,20,10]);
    expect(before.events.at(-2).action).toBe('menolak usulan');
    expect(before.summary).toEqual({pendingProposals:0,openTasks:0,publishedProducts:2});
    createWorkspace(db,{activeMemberIds:() => []});
    expect(read(null)).toEqual(before);
  } finally { db.close(); }
});
