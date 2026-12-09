import {fileURLToPath} from 'node:url';
import {isAbsolute, join} from 'node:path';
import {createApi, maxRequestBodySize, serverOrigins} from './api.js';
import {allowsPreview} from '../src/preview-origin.js';
import {openTeamDatabase} from './database.js';

export function runtimeConfig(env) {
  const port = Number(env.PORT || 4438);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT harus antara 1 dan 65535.');
  const origins = serverOrigins(port, env.RUANG_REDAKSI_ORIGIN || '');
  const hostname = env.HOST || '127.0.0.1';
  const clientId = env.GOOGLE_CLIENT_ID || env.VITE_GOOGLE_CALENDAR_CLIENT_ID || '';
  const production = env.NODE_ENV === 'production';
  if ((production || !['127.0.0.1', 'localhost', '::1'].includes(hostname)) && !origins.every(origin => origin.startsWith('https:'))) {
    throw new Error('Atur RUANG_REDAKSI_ORIGIN ke alamat HTTPS dashboard.');
  }
  if (production && !/^[\w-]+\.apps\.googleusercontent\.com$/.test(clientId)) {
    throw new Error('Google OAuth Client ID aplikasi web diperlukan untuk produksi.');
  }
  if (production && !isAbsolute(env.RUANG_REDAKSI_DB || '')) {
    throw new Error('RUANG_REDAKSI_DB harus berupa jalur absolut pada penyimpanan persisten.');
  }
  return {port, origins, hostname, clientId};
}

export function siteHandler(api, dist = fileURLToPath(new URL('../dist/', import.meta.url)), checkDatabase, previewAllowed = false) {
  const files = new Map();
  for (const name of new Bun.Glob('**/*').scanSync({cwd: dist, onlyFiles: true})) {
    if (!previewAllowed && /^assets[/\\\\]demo-workspace-/.test(name)) continue;
    files.set('/' + name.replaceAll('\\', '/'), Bun.file(join(dist, name)));
  }
  if (!files.has('/index.html')) throw new Error('Jalankan bun run build untuk menyiapkan dashboard.');
  return request => {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path.startsWith('/api/')) return api(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, {status: 405});
    if (path === '/healthz' && checkDatabase) {
      let status = 200;
      try {
        checkDatabase();
      } catch {
        status = 503;
      }
      return new Response(null, {status, headers: {'Cache-Control': 'no-store'}});
    }
    if (!previewAllowed && (path === '/' || path === '/index.html') &&
        (url.searchParams.getAll('mode').includes('demo') || url.searchParams.has('anggota'))) {
      url.searchParams.delete('mode', 'demo');
      url.searchParams.delete('anggota');
      return new Response(null, {status: 302, headers: {Location: '/' + url.search + '#', 'Cache-Control': 'no-store'}});
    }
    const file = files.get(path === '/' ? '/index.html' : path);
    if (!file) return new Response('Halaman tidak ditemukan.', {status: 404});
    return new Response(request.method === 'HEAD' ? null : file, {headers: {
      'Content-Type': file.type || 'application/octet-stream',
      'Cache-Control': path.startsWith('/assets/') ? 'public,max-age=31536000,immutable' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    }});
  };
}

if (import.meta.main) {
  const {port, origins, hostname, clientId} = runtimeConfig(process.env);
  const db = openTeamDatabase();
  const api = createApi(db, {origins, clientId});
  const ready = db.query('SELECT 1 FROM sqlite_schema LIMIT 1');
  Bun.serve({hostname, port, maxRequestBodySize, fetch: siteHandler(api, undefined, () => ready.get(), origins.every(allowsPreview))});
  console.log('Ruang Redaksi tersedia untuk ' + origins.join(' dan '));
}
