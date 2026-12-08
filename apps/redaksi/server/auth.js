import {createHash, randomBytes, randomUUID} from 'node:crypto';
import {createRemoteJWKSet, jwtVerify} from 'jose';
import {members} from '../src/model.js';

const googleKeys = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));
const issuers = ['https://accounts.google.com', 'accounts.google.com'];
const sessionSeconds = 7 * 24 * 60 * 60;
const challengeSeconds = 15 * 60;
const dashboardAdminEmail = 'timitpandanganjogja@gmail.com';
const roster = new Map(members.map(member => [member.id, member]));

export async function verifyGoogleToken(token, clientId, keys = googleKeys) {
  const {payload} = await jwtVerify(token, keys, {
    algorithms: ['RS256'], issuer: issuers, audience: clientId,
    requiredClaims: ['exp', 'sub', 'email', 'email_verified', 'nonce'],
  });
  if (payload.aud !== clientId || (payload.azp && payload.azp !== clientId)) {
    throw Error('Identitas Google tidak ditujukan ke aplikasi ini.');
  }
  return payload;
}

export function initializeAuth(db) {
  db.transaction(() => {
    db.exec(`
      CREATE TABLE IF NOT EXISTS google_accounts (
        id TEXT PRIMARY KEY, google_sub TEXT UNIQUE NOT NULL,
        email TEXT NOT NULL COLLATE NOCASE, member_id TEXT UNIQUE,
        status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','disabled')),
        is_admin INTEGER NOT NULL DEFAULT 0 CHECK(is_admin IN (0,1)),
        CHECK((status = 'active') = (member_id IS NOT NULL))
      );
      CREATE INDEX IF NOT EXISTS google_accounts_email ON google_accounts(email);
      CREATE TABLE IF NOT EXISTS account_sessions (
        token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES google_accounts(id),
        expires_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS login_challenges (token_hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS account_sessions_owner ON account_sessions(account_id);
      CREATE INDEX IF NOT EXISTS account_sessions_expiry ON account_sessions(expires_at);
      CREATE INDEX IF NOT EXISTS login_challenges_expiry ON login_challenges(expires_at);
      CREATE TABLE IF NOT EXISTS auth_migrations (name TEXT PRIMARY KEY);
    `);
    migrateLegacyAccounts(db);
    const migration = 'dashboard-admin-v1';
    if (!db.query('SELECT 1 FROM auth_migrations WHERE name = ?').get(migration)) {
      db.exec(`ALTER TABLE google_accounts ADD COLUMN is_dashboard_admin INTEGER NOT NULL DEFAULT 0 CHECK(is_dashboard_admin IN (0,1));
        CREATE UNIQUE INDEX single_dashboard_admin ON google_accounts(is_dashboard_admin) WHERE is_dashboard_admin = 1;`);
      db.query('INSERT INTO auth_migrations(name) VALUES (?)').run(migration);
    }
    bindDashboardAdmin(db);
  }).immediate();
}

function migrateLegacyAccounts(db) {
  const migration = 'google-accounts-v1';
  if (db.query('SELECT 1 FROM auth_migrations WHERE name = ?').get(migration)) return;
  if (db.query("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'team_members'").get()) {
    const insert = db.query('INSERT INTO google_accounts(id,google_sub,email,member_id,status) VALUES(?,?,?,?,?)');
    for (const old of db.query('SELECT * FROM team_members WHERE google_sub IS NOT NULL').all()) {
      if (roster.has(old.id)) insert.run(randomUUID(), old.google_sub, old.email, old.active ? old.id : null, old.active ? 'active' : 'disabled');
    }
    if (db.query("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'team_sessions'").get()) {
      db.query(`INSERT INTO account_sessions SELECT s.token_hash, a.id, s.expires_at
        FROM team_sessions s JOIN google_accounts a ON a.member_id = s.member_id WHERE s.expires_at > ?`).run(Date.now());
    }
  }
  db.query('INSERT INTO auth_migrations(name) VALUES (?)').run(migration);
}

function bindDashboardAdmin(db) {
  db.query(`UPDATE google_accounts SET is_dashboard_admin = 1, is_admin = 0
    WHERE id = (SELECT MIN(id) FROM google_accounts WHERE email = ? HAVING COUNT(*) = 1)
      AND NOT EXISTS (SELECT 1 FROM google_accounts WHERE is_dashboard_admin = 1)`).run(dashboardAdminEmail);
}

function adminRoles(row) {
  const isDashboardAdmin = Boolean(row.is_dashboard_admin) && row.email.toLowerCase() === dashboardAdminEmail;
  return {isDashboardAdmin, isAdmin: isDashboardAdmin || Boolean(row.is_admin)};
}

export function activeMemberIds(db) {
  return db.query("SELECT member_id FROM google_accounts WHERE status = 'active' ORDER BY member_id").all().map(row => row.member_id);
}

export function listAccounts(db) {
  return db.query('SELECT id,email,member_id,status,is_admin,is_dashboard_admin FROM google_accounts ORDER BY email,id')
    .all().map(row => ({id: row.id, email: row.email, memberId: row.member_id, status: row.status, ...adminRoles(row)}));
}

class AccessError extends Error {
  constructor(status, text) { super(text); this.status = status; }
}

function observedAccount(db, email) {
  const rows = db.query('SELECT id,is_dashboard_admin FROM google_accounts WHERE email = ?').all(email.trim().toLowerCase());
  if (rows.length === 0) throw Error('Pemilik alamat ini perlu masuk melalui Google terlebih dahulu.');
  if (rows.length !== 1) throw Error('Alamat ini terhubung ke beberapa akun Google. Periksa identitas pemiliknya.');
  return rows[0];
}

function assignAccount(db, accountId, memberId) {
  if (memberId !== null && !roster.has(memberId)) throw new AccessError(400, 'Pilih anggota redaksi yang tersedia.');
  const account = db.query('SELECT member_id,status,is_dashboard_admin FROM google_accounts WHERE id = ?').get(accountId);
  if (!account) throw new AccessError(404, 'Akun tidak tersedia.');
  if (account.is_dashboard_admin) throw new AccessError(403, 'Peran Admin tetap dikelola melalui akun Google yang ditetapkan.');
  const status = memberId === null ? 'disabled' : 'active';
  if (account.member_id === memberId && account.status === status) return;
  if (memberId && db.query('SELECT 1 FROM google_accounts WHERE member_id = ? AND id <> ?').get(memberId, accountId)) {
    throw new AccessError(409, 'Anggota redaksi ini sudah terhubung ke akun lain.');
  }
  db.query('UPDATE google_accounts SET member_id = ?, status = ? WHERE id = ?').run(memberId, status, accountId);
  if (account.status === 'active' || status === 'disabled') {
    db.query('DELETE FROM account_sessions WHERE account_id = ?').run(accountId);
  }
}

export function setAdminAccess(db, email, enabled) {
  db.transaction(() => {
    const {id, is_dashboard_admin} = observedAccount(db, email);
    if (is_dashboard_admin) {
      if (!enabled) throw Error('Hak Admin tetap pada akun Google yang ditetapkan.');
      return;
    }
    db.query('UPDATE google_accounts SET is_admin = ? WHERE id = ?').run(Number(enabled), id);
    if (!enabled) db.query('DELETE FROM account_sessions WHERE account_id = ?').run(id);
  }).immediate();
}

export function registerMember(db, id, address) {
  db.transaction(() => assignAccount(db, observedAccount(db, address).id, id)).immediate();
}

export function disableMember(db, id) {
  db.transaction(() => {
    const account = db.query('SELECT id FROM google_accounts WHERE member_id = ?').get(id);
    if (!account) throw Error('Anggota ini belum memiliki akun aktif.');
    assignAccount(db, account.id, null);
  }).immediate();
}

function hash(value) { return createHash('sha256').update(value).digest('hex'); }

function readCookie(request, name) {
  for (const field of (request.headers.get('cookie') || '').split(';')) {
    const [key, value] = field.trim().split('=');
    if (key === name && /^[A-Za-z0-9_-]{43}$/.test(value || '')) return value;
  }
  return null;
}

function reply(data, status = 200, cookies = []) {
  const headers = new Headers({'Cache-Control': 'no-store', 'Vary': 'Cookie'});
  for (const cookie of cookies) headers.append('Set-Cookie', cookie);
  return Response.json(data, {status, headers});
}

export function createAuth(db, {clientId, secureCookies = true, verifyToken = verifyGoogleToken}) {
  initializeAuth(db);
  const prefix = secureCookies ? '__Host-rr-' : 'rr-local-';
  const sessionName = prefix + 'session';
  const challengeName = prefix + 'login';
  const cookie = (name, value, maxAge) => name + '=' + value + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + maxAge + (secureCookies ? '; Secure' : '');

  function sessionAccount(request) {
    const token = readCookie(request, sessionName);
    if (!token) return null;
    return db.query(`SELECT a.* FROM account_sessions s JOIN google_accounts a ON a.id = s.account_id
      WHERE s.token_hash = ? AND s.expires_at > ?`).get(hash(token), Date.now());
  }

  function describe(row) {
    return {
      member: roster.get(row?.member_id) ?? null,
      account: row ? {email: row.email, status: row.status, ...adminRoles(row)} : null,
      clientId: clientId || '', nonce: null,
    };
  }

  function challenge(request) {
    const token = readCookie(request, challengeName);
    if (!token) return null;
    return db.query('SELECT 1 FROM login_challenges WHERE token_hash = ? AND expires_at > ?').get(hash(token), Date.now()) ? token : null;
  }

  function readSession(request) {
    const result = describe(sessionAccount(request));
    if (result.account || !clientId) return reply(result);
    let token = challenge(request);
    const cookies = [];
    if (!token) {
      const now = Date.now();
      db.query('DELETE FROM login_challenges WHERE expires_at <= ?').run(now);
      db.query('DELETE FROM account_sessions WHERE expires_at <= ?').run(now);
      token = randomBytes(32).toString('base64url');
      db.query('INSERT INTO login_challenges(token_hash, expires_at) VALUES (?, ?)').run(hash(token), now + challengeSeconds * 1000);
      cookies.push(cookie(challengeName, token, challengeSeconds));
    }
    return reply({...result, nonce: hash('nonce:' + token)}, 200, cookies);
  }

  async function login(request) {
    if (!clientId) return reply({error: 'Login Google belum dikonfigurasi.'}, 503);
    const attempt = challenge(request);
    if (!attempt) return reply({error: 'Sesi masuk berakhir. Muat ulang halaman untuk masuk kembali.'}, 401);
    let credential;
    try { ({credential} = await request.json()); } catch { return reply({error: 'Data masuk tidak valid.'}, 400); }
    if (typeof credential !== 'string' || !credential || credential.length > 16384) {
      return reply({error: 'Kredensial Google tidak valid.'}, 400);
    }
    let claims;
    try { claims = await verifyToken(credential, clientId); }
    catch { return reply({error: 'Identitas Google belum dapat diverifikasi. Silakan masuk kembali.'}, 401); }
    if (claims?.nonce !== hash('nonce:' + attempt) || claims.email_verified !== true ||
        typeof claims.sub !== 'string' || !claims.sub || claims.sub.length > 255 ||
        typeof claims.email !== 'string' || claims.email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(claims.email)) {
      return reply({error: 'Identitas Google tidak sesuai dengan sesi masuk.'}, 401);
    }
    const email = claims.email.trim().toLowerCase();
    const token = randomBytes(32).toString('base64url');
    const account = db.transaction(() => {
      const now = Date.now();
      if (!db.query('DELETE FROM login_challenges WHERE token_hash = ? AND expires_at > ?').run(hash(attempt), now).changes) return null;
      db.query(`INSERT INTO google_accounts(id,google_sub,email) VALUES (?,?,?)
        ON CONFLICT(google_sub) DO UPDATE SET email = excluded.email`).run(randomUUID(), claims.sub, email);
      if (email === dashboardAdminEmail) bindDashboardAdmin(db);
      const row = db.query('SELECT * FROM google_accounts WHERE google_sub = ?').get(claims.sub);
      const previous = readCookie(request, sessionName);
      if (previous) db.query('DELETE FROM account_sessions WHERE token_hash = ?').run(hash(previous));
      db.query('INSERT INTO account_sessions(token_hash, account_id, expires_at) VALUES (?, ?, ?)').run(hash(token), row.id, now + sessionSeconds * 1000);
      return row;
    }).immediate();
    if (!account) return reply({error: 'Sesi masuk telah berakhir. Silakan masuk kembali.'}, 401);
    return reply(describe(account), 200, [cookie(sessionName, token, sessionSeconds), cookie(challengeName, '', 0)]);
  }

  async function admin(request) {
    const current = sessionAccount(request);
    if (!current) return reply({error: 'Masuk terlebih dahulu.'}, 401);
    if (!adminRoles(current).isAdmin) return reply({error: 'Daftar akun hanya tersedia bagi pengelola akses.'}, 403);
    if (request.method === 'GET') return reply({accounts: listAccounts(db), members});
    let data;
    try { data = await request.json(); } catch { return reply({error: 'Data akun tidak valid.'}, 400); }
    if (!data || typeof data.id !== 'string' || !Object.hasOwn(data, 'memberId')) return reply({error: 'Pilih akun dan anggota redaksi.'}, 400);
    try {
      db.transaction(() => {
        const current = sessionAccount(request);
        if (!current || !adminRoles(current).isAdmin) throw new AccessError(403, 'Akses pengelola berakhir.');
        assignAccount(db, data.id, data.memberId);
      }).immediate();
      return reply({ok:true});
    } catch (error) {
      if (error instanceof AccessError) return reply({error:error.message}, error.status);
      throw error;
    }
  }

  function handle(request, path) {
    if (path === '/api/session' && request.method === 'GET') return readSession(request);
    if (path === '/api/login' && request.method === 'POST') return login(request);
    if (path === '/api/admin/accounts' && ['GET','POST'].includes(request.method)) return admin(request);
    if (path === '/api/logout' && request.method === 'POST') {
      const token = readCookie(request, sessionName);
      if (token) db.query('DELETE FROM account_sessions WHERE token_hash = ?').run(hash(token));
      const attempt = readCookie(request, challengeName);
      if (attempt) db.query('DELETE FROM login_challenges WHERE token_hash = ?').run(hash(attempt));
      return reply({}, 200, [cookie(sessionName, '', 0), cookie(challengeName, '', 0)]);
    }
    return null;
  }

  function roles(request) {
    const row = sessionAccount(request);
    return row ? adminRoles(row) : null;
  }
  return {session: request => sessionAccount(request)?.member_id ?? null, roles, handle};
}
