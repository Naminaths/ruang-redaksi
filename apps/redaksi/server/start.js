import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {createApi, googleClientId, maxRequestBodySize, serverOrigins} from './api.js';
import {openTeamDatabase} from './database.js';

export function siteHandler(api, dist = fileURLToPath(new URL('../dist/', import.meta.url))) {
  const files = new Map();
  for (const name of new Bun.Glob('**/*').scanSync({cwd: dist, onlyFiles: true})) {
    files.set('/' + name.replaceAll('\\', '/'), Bun.file(join(dist, name)));
  }
  if (!files.has('/index.html')) throw new Error('Jalankan bun run build untuk menyiapkan dashboard.');
  return request => {
    const path = new URL(request.url).pathname;
    if (path.startsWith('/api/')) return api(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, {status: 405});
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
  const port = Number(process.env.PORT || 4438);
  const origins = serverOrigins(port);
  const hostname = process.env.HOST || '127.0.0.1';
  if (!['127.0.0.1', 'localhost', '::1'].includes(hostname) && !origins.every(origin => origin.startsWith('https:'))) {
    throw new Error('Atur RUANG_REDAKSI_ORIGIN HTTPS untuk akses dari perangkat lain.');
  }
  const api = createApi(openTeamDatabase(), {origins, clientId: googleClientId()});
  Bun.serve({hostname, port, maxRequestBodySize, fetch: siteHandler(api)});
  console.log('Ruang Redaksi tersedia untuk ' + origins.join(' dan '));
}
