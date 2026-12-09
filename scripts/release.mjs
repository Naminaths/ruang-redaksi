import {createHash} from 'node:crypto';
import {cpSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = join(root, 'apps/redaksi');
const output = join(root, 'artifacts');
const calendarId = process.env.VITE_GOOGLE_CALENDAR_CLIENT_ID;
if (!/^[\w-]+\.apps\.googleusercontent\.com$/.test(calendarId || '')) {
  throw new Error('Isi VITE_GOOGLE_CALENDAR_CLIENT_ID untuk membangun fitur Google Kalender reporter.');
}

async function run(cmd, cwd) {
  const child = Bun.spawn(cmd, {cwd, stdout: 'inherit', stderr: 'inherit'});
  if (await child.exited !== 0) throw new Error('Gagal menjalankan ' + cmd.join(' '));
}

await run([process.execPath, 'run', 'test'], app);
await run([process.execPath, 'run', 'build'], app);
mkdirSync(output, {recursive: true});
const staging = mkdtempSync(join(tmpdir(), 'ruang-redaksi-release-'));
const partial = join(output, '.release-' + crypto.randomUUID() + '.tar.gz');
try {
  cpSync(join(app, 'dist'), join(staging, 'dist'), {recursive: true});
  const server = await Bun.build({
    entrypoints: [join(app, 'server/start.js')], outdir: join(staging, 'server'),
    target: 'bun', env: 'disable', format: 'esm',
  });
  if (!server.success) throw new AggregateError(server.logs, 'Build server gagal');
  const loginId = process.env.GOOGLE_CLIENT_ID || calendarId;
  if (!/^[\w-]+\.apps\.googleusercontent\.com$/.test(loginId)) throw new Error('ID publik klien login Google tidak valid.');
  const template = readFileSync(join(root, 'deploy/ruang-redaksi.env.example'), 'utf8');
  writeFileSync(join(staging, 'ruang-redaksi.env'), template.replace('__PUBLIC_WEB_CLIENT_ID__', loginId));
  for (const name of ['backup.js', 'ruang-redaksi.service']) {
    cpSync(join(root, 'deploy', name), join(staging, name));
  }
  await run(['tar', '-czf', partial, 'server', 'dist', 'backup.js', 'ruang-redaksi.env', 'ruang-redaksi.service'], staging);
  await run([process.execPath, join(root, 'scripts/check-release.mjs'), partial], staging);
  const digest = createHash('sha256').update(readFileSync(partial)).digest('hex');
  const filename = 'ruang-redaksi-' + digest.slice(0, 12) + '.tar.gz';
  renameSync(partial, join(output, filename));
  writeFileSync(join(output, filename + '.sha256'), digest + '  ' + filename + '\n');
  console.log('Paket produksi: ' + join(output, filename));
} finally {
  rmSync(partial, {force: true});
  rmSync(staging, {recursive: true, force: true});
}
