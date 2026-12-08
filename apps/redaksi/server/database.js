import {Database} from 'bun:sqlite';
import {mkdirSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const repository = fileURLToPath(new URL('../../../', import.meta.url));

export function openTeamDatabase(path = process.env.RUANG_REDAKSI_DB || '.data/ruang-redaksi.sqlite') {
  const filename = path === ':memory:' ? path : resolve(repository, path);
  if (filename !== ':memory:') mkdirSync(dirname(filename), {recursive: true, mode: 0o700});
  const db = new Database(filename, {create: true, strict: true});
  db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;');
  return db;
}
