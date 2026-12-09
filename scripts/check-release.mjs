import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {Database} from 'bun:sqlite';

const archive = resolve(process.argv[2]);
const content = Bun.spawnSync(['tar', '-tzf', archive]);
assert.equal(content.exitCode, 0, 'Arsip tidak dapat dibaca');
const entries = content.stdout.toString().trim().split(/\r?\n/);
for (const entry of entries) {
  assert.match(entry, /^(server\/((start\.js)?)|dist\/(assets\/[^/]*|[\w.-]*)|backup\.js|ruang-redaksi\.env|ruang-redaksi\.service)$/);
  assert.doesNotMatch(entry, /(?:^|\/)\.|\.sqlite|\.map$/);
}
const dir = mkdtempSync(join(tmpdir(), 'redaksi-smoke-'));
let service;
try {
  assert.equal(Bun.spawnSync(['tar', '-xzf', archive, '-C', dir]).exitCode, 0);
  const reservation = Bun.serve({hostname:'127.0.0.1', port:0, fetch: () => new Response()});
  const port = reservation.port;
  await reservation.stop(true);
  const host = 'redaksi.example';
  const source = join(dir, 'team.sqlite');
  const env = {...process.env, NODE_ENV:'production', HOST:'127.0.0.1', PORT:String(port),
    GOOGLE_CLIENT_ID:'smoke-test.apps.googleusercontent.com', RUANG_REDAKSI_ORIGIN:'https://' + host, RUANG_REDAKSI_DB:source};
  const get = path => fetch('http://127.0.0.1:' + port + path, {headers: {Host: host}});
  const start = async database => {
    service = Bun.spawn([process.execPath, 'server/start.js'], {cwd:dir, env:{...env, RUANG_REDAKSI_DB:database}, stdout:'ignore', stderr:'inherit'});
    for (let attempt = 0; attempt < 100; attempt++) {
      if (service.exitCode !== null) throw new Error('Server berhenti sebelum siap.');
      try { if ((await get('/healthz')).ok) return; } catch {}
      await Bun.sleep(100);
    }
    throw new Error('Server belum siap dalam 10 detik.');
  };
  await start(source);
  const home = await get('/');
  assert.equal(home.status, 200);
  const asset = (await home.text()).match(/src="(\/assets\/[^"]+\.js)"/)?.[1];
  assert.ok(asset);
  const legacy = await fetch('http://127.0.0.1:' + port + '/?mode=demo&anggota=widi', {headers:{Host:host}, redirect:'manual'});
  assert.equal(legacy.status, 302);
  assert.equal(legacy.headers.get('location'), '/#');
  const demoAsset = entries.find(entry => /^dist\/assets\/demo-workspace-.*\.js$/.test(entry));
  assert.ok(demoAsset, 'Modul contoh diperlukan untuk staging');
  assert.equal((await get(demoAsset.slice(4))).status, 404);
  const js = await get(asset);
  assert.equal(js.status, 200);
  assert.match(js.headers.get('cache-control'), /immutable/);
  assert.equal((await get('/api/workspace')).status, 401);
  assert.equal((await get('/api/admin/accounts')).status, 401);
  const session = await get('/api/session');
  const identity = await session.json();
  assert.equal(identity.clientId, env.GOOGLE_CLIENT_ID);
  assert.ok(identity.nonce);
  assert.match(session.headers.get('set-cookie'), /HttpOnly/i);
  assert.match(session.headers.get('set-cookie'), /Secure/i);
  assert.ok(existsSync(source));
  const snapshot = join(dir, 'backup.sqlite');
  assert.equal(Bun.spawnSync([process.execPath, 'backup.js', snapshot], {cwd:dir, env}).exitCode, 0);
  service.kill();
  await service.exited;
  service = null;
  await start(snapshot);
  const check = new Database(snapshot, {readonly:true});
  try { assert.ok(check.query('SELECT count(*) AS n FROM login_challenges').get().n > 0); }
  finally { check.close(); }
  assert.equal((await get('/api/workspace')).status, 401);
  console.log('Paket lulus uji HTTP, sesi aman, akses anonim, pemulihan cadangan, dan restart.');
} finally {
  if (service) { service.kill(); await service.exited; }
  rmSync(dir, {recursive:true, force:true});
}
