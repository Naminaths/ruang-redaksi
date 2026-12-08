import {expect, test} from 'bun:test';
import {createApi, serverOrigins} from '../server/api.js';
import {openTeamDatabase} from '../server/database.js';

test('jalur HTTP membatasi data, asal permintaan dan akses admin sebelum profil disetujui', async () => {
  const origin = 'https://redaksi.test';
  const clientId = 'client-id-uji';
  const db = openTeamDatabase(':memory:');
  const api = createApi(db, {
    origins: [origin], clientId,
    verifyToken: async nonce => ({
      iss: 'https://accounts.google.com', aud: clientId, exp: Math.floor(Date.now() / 1000) + 60,
      sub: 'akun-uji', email: 'anggota@example.test', email_verified: true, nonce,
    }),
  });
  const get = (path, cookie = '') => api(new Request(origin + path, {headers: {cookie}}));
  const post = (path, body, cookie, headers = {}) => api(new Request(origin + path, {
    method: 'POST', headers: {origin, cookie, 'content-type': 'application/json', ...headers},
    body: JSON.stringify(body),
  }));
  try {
    const first = await get('/api/session');
    const {nonce, member} = await first.json();
    expect(member).toBeNull();
    const challenge = first.headers.getSetCookie()[0].split(';')[0];
    expect((await get('/api/workspace?anggota=widi')).status).toBe(401);
    expect((await post('/api/login', {credential:nonce}, challenge, {origin:'https://situs-lain.test'})).status).toBe(403);
    const login = await post('/api/login', {credential:nonce}, challenge);
    expect(login.status).toBe(200);
    const identity = await login.json();
    expect(identity.account.status).toBe('pending');
    expect(identity.member).toBeNull();
    const sessionCookie = login.headers.getSetCookie().find(field => field.includes('session=') && !field.includes('Max-Age=0')).split(';')[0];
    const workspace = await get('/api/workspace', sessionCookie);
    expect([401,403]).toContain(workspace.status);
    expect(await workspace.json()).not.toHaveProperty('rows');
    expect((await get('/api/admin/accounts', sessionCookie)).status).toBe(403);
    expect((await post('/api/admin/accounts', {id:'akun-uji', memberId:'widi'}, sessionCookie)).status).toBe(403);
    expect((await post('/api/proposals', {title:'Tidak tersimpan', actor:'widi'}, sessionCookie)).ok).toBe(false);
    const signout = await post('/api/logout', {}, sessionCookie);
    expect(signout.ok).toBe(true);
    expect((await (await get('/api/session', sessionCookie)).json()).account).toBeNull();
    expect(signout.headers.get('cache-control')).toBe('no-store');
  } finally { db.close(); }
});

test('origin kerja tim menerima HTTPS dan alamat pengembangan lokal', () => {
  expect(serverOrigins(4473, '')).toContain('http://localhost:4473');
  expect(serverOrigins(4438, 'https://redaksi.test')).toEqual(['https://redaksi.test']);
  expect(() => serverOrigins(4438, 'http://redaksi.test')).toThrow();
});
