import {Database} from 'bun:sqlite';
import {closeSync, openSync, rmSync} from 'node:fs';
import {isAbsolute} from 'node:path';

export function backup(source, destination) {
  if (!source || !isAbsolute(source) || !destination || !isAbsolute(destination)) {
    throw new Error('Gunakan jalur absolut basis data dan berkas cadangan baru.');
  }
  const db = new Database(source, {readonly: true});
  try {
    const fd = openSync(destination, 'wx', 0o600);
    closeSync(fd);
    try {
      db.exec('PRAGMA busy_timeout=5000');
      db.query('VACUUM INTO ?').run(destination);
      const copy = new Database(destination, {readonly: true});
      try {
        if (copy.query('PRAGMA integrity_check').get().integrity_check !== 'ok') throw new Error('Salinan gagal diverifikasi.');
      } finally {
        copy.close();
      }
    } catch (error) {
      rmSync(destination, {force: true});
      throw error;
    }
  } finally {
    db.close();
  }
}

if (import.meta.main) {
  backup(process.env.RUANG_REDAKSI_DB, process.argv[2]);
  console.log('Cadangan SQLite tersimpan dan lolos pemeriksaan integritas.');
}
