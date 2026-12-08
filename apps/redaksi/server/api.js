import {activeMemberIds, createAuth} from './auth.js';
import {createWorkspace} from './workspace.js';
import {createActivityReader} from './activity.js';
import {members} from '../src/model.js';

export const maxRequestBodySize = 1024 * 1024;

export function serverOrigins(port, configured = process.env.RUANG_REDAKSI_ORIGIN) {
  if (!configured) return [`http://127.0.0.1:${port}`, `http://localhost:${port}`];
  const url = new URL(configured);
  if (url.origin !== configured || !(url.protocol === 'https:' ||
      (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)))) {
    throw new Error('Isi RUANG_REDAKSI_ORIGIN dengan origin HTTPS tanpa jalur atau garis miring akhir.');
  }
  return [url.origin];
}

export function createApi(db, {origins, clientId, verifyToken}) {
  const hosts = new Set(origins.map(origin => new URL(origin).host));
  const auth = createAuth(db, {clientId, secureCookies: origins.every(origin => origin.startsWith('https:')), verifyToken});
  const workspace = createWorkspace(db, {activeMemberIds: () => activeMemberIds(db)});
  const readActivity = createActivityReader(db);
  const error = (status, message) => Response.json({error: message}, {status});
  async function route(request) {
    const url = new URL(request.url);
    if (!hosts.has(request.headers.get('host') || url.host)) return error(403, 'Alamat ruang kerja tidak dikenali.');
    if (request.method !== 'GET') {
      if (request.method !== 'POST') return error(405, 'Metode tidak tersedia.');
      if (!origins.includes(request.headers.get('origin'))) return error(403, 'Asal permintaan tidak sesuai.');
      if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
        return error(415, 'Gunakan permintaan JSON.');
      }
    }
    const expected = request.headers.get('x-ruang-member');
    if (expected && auth.session(request) !== expected) return error(401, 'Akun telah berubah. Periksa kembali sesi Anda.');
    if (['/api/session', '/api/login', '/api/logout', '/api/admin/accounts'].includes(url.pathname)) {
      return await auth.handle(request, url.pathname) || error(405, 'Metode tidak tersedia.');
    }
    if (url.pathname === '/api/admin/activity') {
      const roles = auth.roles(request);
      if (!roles) return error(401, 'Masuk terlebih dahulu.');
      if (!roles.isDashboardAdmin) return error(403, 'Aktivitas tim hanya tersedia bagi Admin dashboard.');
      if (request.method !== 'GET') return error(405, 'Aktivitas tim hanya dapat dibaca.');
      const member = url.searchParams.get('member');
      if (member !== null && !members.some(person => person.id === member)) return error(400, 'Pilih anggota tim yang tersedia.');
      return Response.json(readActivity(member));
    }
    const memberId = auth.session(request);
    if (!memberId) return error(401, 'Sesi berakhir atau akun berubah. Silakan masuk kembali.');
    return await workspace(request, url.pathname, memberId) || error(404, 'Halaman tidak ditemukan.');
  }
  return async function api(request) {
    let response;
    try {
      response = await route(request);
    } catch (failure) {
      console.error('Kesalahan layanan Ruang Redaksi:', failure.name);
      response = error(500, 'Layanan belum bisa memproses permintaan. Coba lagi.');
    }
    response.headers.set('Cache-Control', 'no-store');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    return response;
  };
}

export function googleClientId() {
  return process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CALENDAR_CLIENT_ID || '';
}
