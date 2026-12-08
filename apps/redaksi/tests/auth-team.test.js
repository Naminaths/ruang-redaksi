import {beforeAll, expect, test} from 'bun:test';
import {Database} from 'bun:sqlite';
import {createHash} from 'node:crypto';
import {generateKeyPair, SignJWT} from 'jose';
import {activeMemberIds, createAuth, registerMember, setAdminAccess, initializeAuth, verifyGoogleToken} from '../server/auth.js';

const dashboardAdminEmail = 'timitpandanganjogja@gmail.com';
const issuer = 'https://accounts.google.com';
const clientId = 'redaksi-test-client';
const address = 'anggota-uji@example.org';
let keys;
beforeAll(async () => { keys = await generateKeyPair('RS256'); });

const request = (path, cookie = '', body) => new Request('https://redaksi.test/api/' + path, {
  method: body === undefined ? 'GET' : 'POST',
  headers: {'Content-Type': 'application/json', cookie},
  body: body === undefined ? undefined : JSON.stringify(body),
});

function fixture(db = new Database(':memory:')) {
  const auth = createAuth(db, {clientId, verifyToken: (token, audience) => verifyGoogleToken(token, audience, keys.publicKey)});
  const send = req => auth.handle(req, new URL(req.url).pathname);
  async function challenge() {
    const res = await send(request('session'));
    expect(res.headers.get('cache-control')).toBe('no-store');
    const {nonce} = await res.json();
    return {nonce, cookie: res.headers.getSetCookie()[0].split(';')[0]};
  }
  async function signin(extra = {}) {
    const a = await challenge();
    const login = await send(request('login', a.cookie, {credential: await sign(a.nonce, extra), memberId:'widi', isAdmin:true}));
    expect(login.status).toBe(200);
    return login.headers.getSetCookie()[0].split(';')[0];
  }
  return {db, auth, send, challenge, signin};
}

function sign(nonce, extra = {}, signingKey = keys.privateKey) {
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({iss: issuer, aud: clientId, exp: now + 600, sub: 'subject-resti', email: address,
    email_verified: true, nonce, ...extra}).setProtectedHeader({alg: 'RS256'}).sign(signingKey);
}

test('login memeriksa tantangan browser dan token Google yang ditandatangani untuk aplikasi yang benar', async () => {
  const {db, send, challenge} = fixture();
  try {
    const a = await challenge();
    const b = await challenge();
    const sendLogin = (credential, cookie) => send(request('login', cookie, {credential}));
    expect((await sendLogin(await sign(a.nonce), b.cookie)).status).toBe(401);
    expect((await sendLogin(await sign(a.nonce), '')).status).toBe(401);
    for (const wrong of [{aud:'another-client'}, {iss:'https://other.example'}, {exp:1}, {email_verified:false}]) {
      expect((await sendLogin(await sign(a.nonce, wrong), a.cookie)).status).toBe(401);
    }
    const anotherKey = await generateKeyPair('RS256');
    expect((await sendLogin(await sign(a.nonce, {}, anotherKey.privateKey), a.cookie)).status).toBe(401);
    const signed = await sign(a.nonce);
    const login = await sendLogin(signed, a.cookie);
    expect(login.status).toBe(200);
    expect((await login.json()).account).toEqual({email:address,status:'pending',isAdmin:false,isDashboardAdmin:false});
    const [sessionCookie] = login.headers.getSetCookie();
    expect(sessionCookie).toContain('__Host-');
    expect(sessionCookie).toContain('HttpOnly');
    expect(sessionCookie).toContain('Secure');
    const cookie = sessionCookie.split(';')[0];
    expect(db.query('SELECT token_hash FROM account_sessions').get().token_hash).not.toBe(cookie.split('=')[1]);
    expect((await sendLogin(signed, a.cookie)).status).toBe(401);
    await send(request('logout', cookie, {}));
    expect((await (await send(request('session', cookie))).json()).account).toBeNull();
  } finally { db.close(); }
});

test('akun Google menunggu, hanya pengelola menugaskan satu profil, pencabutan dan perpindahan mengakhiri sesi', async () => {
  const {db, auth, send, signin} = fixture();
  try {
    expect(() => setAdminAccess(db, address, true)).toThrow();
    const resti = await signin();
    const adminEmail = 'pengelola-uji@gmail.com';
    const admin = await signin({sub:'sub-admin',email:adminEmail});
    const status = async cookie => (await send(request('session', cookie))).json();
    const assign = (cookie, id, memberId) => send(request('admin/accounts', cookie, {id, memberId}));
    expect(auth.session(request('session', resti))).toBeNull();
    expect((await send(request('admin/accounts',resti))).status).toBe(403);
    expect((await send(request('admin/accounts'))).status).toBe(401);
    setAdminAccess(db, adminEmail.toUpperCase(), true);
    expect((await status(admin)).member).toBeNull();
    expect((await status(admin)).account.isAdmin).toBe(true);
    const registry = await (await send(request('admin/accounts',admin))).json();
    expect(registry.members).toHaveLength(6);
    const reporter = registry.accounts.find(row => row.email === address);
    const owner = registry.accounts.find(row => row.email === adminEmail);
    expect((await assign(resti,reporter.id,'widi')).status).toBe(403);
    expect((await assign(admin,reporter.id,'other')).status).toBe(400);
    expect((await assign(admin,reporter.id,'resti')).status).toBe(200);
    expect((await status(resti)).member.id).toBe('resti');
    expect((await assign(admin,owner.id,'resti')).status).toBe(409);
    expect(activeMemberIds(db)).toEqual(['resti']);
    expect((await assign(admin,reporter.id,'widi')).status).toBe(200);
    expect((await status(resti)).account).toBeNull();
    const reassigned = await signin();
    expect((await status(reassigned)).member.id).toBe('widi');
    expect((await send(request('admin/accounts',reassigned))).status).toBe(403);
    expect((await assign(admin,reporter.id,null)).status).toBe(200);
    expect((await status(reassigned)).account).toBeNull();
    const disabled = await signin();
    expect((await status(disabled)).account.status).toBe('disabled');
    expect(auth.session(request('session', disabled))).toBeNull();
    expect(activeMemberIds(db)).toEqual([]);
    const unrelated = await signin({sub:'another-sub'});
    expect((await status(unrelated)).account.status).toBe('pending');
    expect(() => setAdminAccess(db,address,true)).toThrow();
    expect((await assign(admin,reporter.id,'resti')).status).toBe(200);
    expect((await status(unrelated)).member).toBeNull();
    setAdminAccess(db, adminEmail, false);
    expect((await send(request('admin/accounts',admin))).status).toBe(401);
  } finally { db.close(); }
});

test('migrasi mempertahankan ikatan sub yang sudah diverifikasi dan tidak mengaktifkan alamat yang baru didaftarkan', () => {
  const db = new Database(':memory:');
  try {
    db.exec(`CREATE TABLE team_members (id TEXT PRIMARY KEY,email TEXT,google_sub TEXT,active INTEGER);
      CREATE TABLE team_sessions (token_hash TEXT,member_id TEXT,expires_at INTEGER);
      INSERT INTO team_members VALUES ('resti','r@example.org','old-sub',1),('widi','w@example.org',NULL,1);`);
    db.query('INSERT INTO team_sessions VALUES(?,?,?)').run('old-hash','resti',Date.now()+60000);
    initializeAuth(db);
    expect(activeMemberIds(db)).toEqual(['resti']);
    expect(db.query('SELECT COUNT(*) AS n FROM account_sessions').get().n).toBe(1);
    db.query('DELETE FROM account_sessions WHERE token_hash = ?').run('old-hash');
    initializeAuth(db);
    expect(db.query('SELECT COUNT(*) AS n FROM account_sessions').get().n).toBe(0);
    expect(db.query('SELECT COUNT(*) AS n FROM team_members').get().n).toBe(2);
  } finally { db.close(); }
});

test('Admin tetap masuk dengan Google, mengelola enam profil dan tidak mengambil slot redaksi', async () => {
  const {db, auth, send, signin, challenge} = fixture();
  const get = async (path, cookie) => (await send(request(path, cookie))).json();
  try {
    const attempt = await challenge();
    const unverified = await sign(attempt.nonce, {email:dashboardAdminEmail, email_verified:false});
    expect((await send(request('login', attempt.cookie, {credential:unverified}))).status).toBe(401);
    const alias = await signin({sub:'alias',email:'tim.it.pandanganjogja@gmail.com'});
    expect((await get('session',alias)).account.isDashboardAdmin).toBe(false);
    const owner = await signin({sub:'canonical-owner',email:dashboardAdminEmail.toUpperCase()});
    const ownerSession = await get('session',owner);
    expect(ownerSession.account).toMatchObject({email:dashboardAdminEmail,isDashboardAdmin:true,isAdmin:true});
    expect(ownerSession.member).toBeNull();
    expect(auth.session(request('session',owner))).toBeNull();
    const registry = await get('admin/accounts',owner);
    expect(registry.members).toHaveLength(6);
    const adminRow = registry.accounts.find(account => account.isDashboardAdmin);
    const reporter = registry.accounts.find(account => account.email !== dashboardAdminEmail);
    const assign = (id, memberId) => send(request('admin/accounts', owner, {id, memberId}));
    expect(adminRow.email).toBe(dashboardAdminEmail);
    expect(adminRow.memberId).toBeNull();
    expect((await assign(adminRow.id, 'widi')).status).toBe(403);
    expect((await assign(adminRow.id, null)).status).toBe(403);
    expect((await assign(reporter.id, 'admin')).status).toBe(400);
    expect((await assign(reporter.id, 'resti')).status).toBe(200);
    expect(activeMemberIds(db)).toEqual(['resti']);
    expect(() => registerMember(db,'widi',dashboardAdminEmail)).toThrow();
    expect(() => setAdminAccess(db,dashboardAdminEmail,false)).toThrow();
    expect((await send(request('admin/accounts',owner))).status).toBe(200);
    const otherSubject = await signin({sub:'other-account',email:dashboardAdminEmail});
    expect((await get('session',otherSubject)).account.isDashboardAdmin).toBe(false);
    expect((await send(request('admin/accounts',otherSubject))).status).toBe(403);
    await signin({sub:'canonical-owner',email:'renamed@example.org'});
    expect((await send(request('admin/accounts',owner))).status).toBe(403);
    expect((await send(request('admin/accounts',otherSubject))).status).toBe(403);
    const restored = await signin({sub:'canonical-owner',email:dashboardAdminEmail});
    expect((await get('session',restored)).account.isDashboardAdmin).toBe(true);
  } finally { db.close(); }
});

test('pembaruan mengenali sesi Admin lama dan menahan penetapan jika ada dua identitas terverifikasi', async () => {
  for (const ambiguous of [false, true]) {
    const db = new Database(':memory:');
    try {
      db.exec(`CREATE TABLE google_accounts (id TEXT PRIMARY KEY, google_sub TEXT UNIQUE NOT NULL, email TEXT NOT NULL COLLATE NOCASE,
        member_id TEXT UNIQUE, status TEXT NOT NULL DEFAULT 'pending', is_admin INTEGER NOT NULL DEFAULT 0);
        CREATE TABLE account_sessions (token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL, expires_at INTEGER NOT NULL);
        CREATE TABLE auth_migrations (name TEXT PRIMARY KEY);
        INSERT INTO auth_migrations VALUES ('google-accounts-v1');`);
      const add = db.query('INSERT INTO google_accounts(id,google_sub,email) VALUES(?,?,?)');
      add.run('old-owner','original-sub',dashboardAdminEmail);
      if (ambiguous) add.run('other-account','other-sub',dashboardAdminEmail);
      const token = 'x'.repeat(43);
      const cookie = '__Host-rr-session=' + token;
      db.query('INSERT INTO account_sessions VALUES (?,?,?)').run(createHash('sha256').update(token).digest('hex'),'old-owner',Date.now()+60000);
      const {send, signin} = fixture(db);
      initializeAuth(db);
      const result = await (await send(request('session',cookie))).json();
      expect(result.account.isDashboardAdmin).toBe(!ambiguous);
      expect(result.account.isAdmin).toBe(!ambiguous);
      expect(result.member).toBeNull();
      expect((await send(request('admin/accounts',cookie))).status).toBe(ambiguous ? 403 : 200);
      if (ambiguous) {
        const newSession = await signin({sub:'original-sub',email:dashboardAdminEmail});
        expect((await send(request('admin/accounts',newSession))).status).toBe(403);
      }
    } finally { db.close(); }
  }
});
