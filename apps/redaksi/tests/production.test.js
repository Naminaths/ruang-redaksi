import {expect, test} from 'bun:test';
import {Database} from 'bun:sqlite';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {backup} from '../../../deploy/backup.js';
import {runtimeConfig, siteHandler} from '../server/start.js';
import {openTeamDatabase} from '../server/database.js';

test('produksi memerlukan origin HTTPS, ID web Google dan lokasi data permanen', () => {
  const env = {NODE_ENV: 'production', RUANG_REDAKSI_ORIGIN: 'https://redaksi.example',
    GOOGLE_CLIENT_ID: 'contoh.apps.googleusercontent.com', RUANG_REDAKSI_DB: join(tmpdir(), 'team.sqlite')};
  expect(runtimeConfig(env).origins).toEqual([env.RUANG_REDAKSI_ORIGIN]);
  for (const invalid of [{RUANG_REDAKSI_ORIGIN: ''}, {RUANG_REDAKSI_ORIGIN: 'http://localhost'},
    {GOOGLE_CLIENT_ID: ''}, {RUANG_REDAKSI_DB: ':memory:'}, {PORT: 'salah'}]) {
    expect(() => runtimeConfig({...env, ...invalid})).toThrow();
  }
  expect(runtimeConfig({}).hostname).toBe('127.0.0.1');
});

test('healthz melaporkan kesiapan basis data tanpa menerbitkan sesi', () => {
  const dir = mkdtempSync(join(tmpdir(), 'redaksi-health-'));
  try {
    writeFileSync(join(dir, 'index.html'), 'Ruang Redaksi');
    const request = new Request('http://localhost/healthz');
    const handler = check => siteHandler(() => { throw new Error('API login tidak diperlukan'); }, dir, check);
    expect(handler(() => {})(request).status).toBe(200);
    expect(handler(() => { throw new Error('offline'); })(request).status).toBe(503);
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

test('cadangan memuat perubahan WAL dan dapat dibuka tanpa koneksi asli', () => {
  const dir = mkdtempSync(join(tmpdir(), 'redaksi-backup-'));
  const source = join(dir, 'team.sqlite');
  const target = join(dir, 'snapshot.sqlite');
  const db = openTeamDatabase(source);
  try {
    db.exec("CREATE TABLE agenda (title TEXT); INSERT INTO agenda VALUES ('Rapat')");
    backup(source, target);
    db.exec("INSERT INTO agenda VALUES ('Rapat berikutnya')");
    expect(() => backup(source, target)).toThrow();
    const restored = new Database(target, {readonly: true});
    try { expect(restored.query('SELECT title FROM agenda').all()).toEqual([{title:'Rapat'}]); }
    finally { restored.close(); }
  } finally { db.close(); rmSync(dir, {recursive: true, force: true}); }
});
