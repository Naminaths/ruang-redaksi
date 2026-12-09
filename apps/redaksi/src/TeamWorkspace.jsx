import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowRight, Newspaper, Video} from 'lucide-react';
import App, {Brand, OfficeLogo, OfficeSignature} from './App.jsx';
import AccessAdmin, {TeamAccessPanel} from './AccessAdmin.jsx';
import AdminHome from './AdminHome.jsx';
import {Button} from './components/ui/button';
import {loadGoogle} from './reporterCalendar.js';
import './team.css';

async function api(path, body, memberId) {
  const headers = {Accept: 'application/json'};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (memberId) headers['X-Ruang-Member'] = memberId;
  const response = await fetch('/api/' + path, {
    headers, method: body === undefined ? 'GET' : 'POST',
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(20000),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    const error = new Error(data?.error || 'Layanan tim belum dapat dihubungi. Coba lagi.');
    error.status = response.status;
    throw error;
  }
  return data;
}

function GoogleButton({clientId, nonce, onCredential}) {
  const target = useRef(null);
  const [message, setMessage] = useState('Memuat tombol Google…');
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let current = true;
    const container = target.current;
    setFailed(false);
    setMessage('Memuat tombol Google…');
    loadGoogle().then(() => {
      if (!current) return;
      const identity = window.google.accounts.id;
      identity.initialize({client_id:clientId, nonce, callback:result => {
        if (current && result.credential) onCredential(result.credential);
      }});
      identity.renderButton(container, {theme:'outline', size:'large', text:'signin_with', locale:'id'});
      setMessage('');
    }).catch(() => {
      if (current) {setFailed(true); setMessage('Tombol Google belum dapat dimuat.');}
    });
    return () => {current = false; container.replaceChildren();};
  }, [clientId, nonce, attempt, onCredential]);
  return <>
    <div className="team-google" ref={target}/>
    {message && <p role="status">{message}</p>}
    {failed && <Button variant="outline" onClick={() => setAttempt(n => n + 1)}>Muat ulang Google</Button>}
  </>;
}

function ConnectedWorkspace({accountId, member, resetSession, openAdmin, logout}) {
  const [snapshot, setSnapshot] = useState(null);
  const [error, setError] = useState('');
  const sequence = useRef(0);
  const mounted = useRef(false);
  const active = member.id;
  const request = useCallback(async (path, body) => {
    try {
      return await api(path, body, active);
    } catch (cause) {
      if (mounted.current && cause.status === 401) resetSession();
      throw cause;
    }
  }, [active, resetSession]);
  const refresh = useCallback(async () => {
    const generation = ++sequence.current;
    try {
      const result = await request('workspace');
      if (!Array.isArray(result.rows) || !Array.isArray(result.goals) ||
          !Array.isArray(result.readIds) || !Array.isArray(result.memberIds)) {
        throw Error('Data ruang kerja belum tersedia. Coba lagi.');
      }
      if (mounted.current && sequence.current === generation) {
        setSnapshot(result);
        setError('');
      }
      return result;
    } catch (cause) {
      if (mounted.current && sequence.current === generation) setError(cause.message || 'Gagal memuat ruang kerja.');
      throw cause;
    }
  }, [request]);
  useEffect(() => {
    mounted.current = true;
    let running = true;
    let timer;
    async function poll() {
      if (!document.hidden) await refresh().catch(() => {});
      if (running) timer = setTimeout(poll, 2500);
    }
    function onFocus() {if (!document.hidden) refresh().catch(() => {});}
    poll();
    window.addEventListener('focus', onFocus);
    window.addEventListener('pageshow', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      mounted.current = false;
      running = false;
      clearTimeout(timer);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('pageshow', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [refresh]);

  async function save(path, body) {
    await request(path, body);
    // The write is committed even if the follow-up read loses its connection.
    await refresh().catch(() => {});
  }
  return <App team={{accountId, member, openAdmin, rows:snapshot?.rows ?? null, goals:snapshot?.goals ?? [],
    readIds:snapshot?.readIds ?? [], memberIds:snapshot?.memberIds ?? [], error, refresh, save, logout}}/>;
}

export default function TeamWorkspace({previewAllowed = false}) {
  const [session, setSession] = useState(null);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [destination, setDestination] = useState('');
  const localPreview = ['127.0.0.1', 'localhost', '[::1]'].includes(window.location.hostname);
  const studioUrl = import.meta.env.VITE_STUDIO_LOGIN_URL || (localPreview ? 'http://127.0.0.1:4427/studio/' : '');
  const [route, setRoute] = useState(() => window.location.hash);
  const pending = useRef(false);
  const revision = useRef(0);

  const check = useCallback(async (notice = '') => {
    const id = ++revision.current;
    setSession(null);
    setError(notice);
    setChecking(true);
    try {
      const result = await api('session');
      if (!('member' in result)) throw Error('Sesi tim belum tersedia.');
      if (id === revision.current) setSession(result);
    } catch (cause) {
      if (id === revision.current) setError(cause.message || 'Gagal memeriksa sesi.');
    } finally {
      if (id === revision.current) setChecking(false);
    }
  }, []);
  useEffect(() => {check(); return () => {revision.current++;};}, [check]);
  useEffect(() => {
    const follow = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);
  const refreshAccount = useCallback(async () => {
    const stamp = revision.current;
    const result = await api('session');
    if (stamp === revision.current) setSession(result);
  }, []);
  const account = session?.account;
  const accessPage = route === '#akses-tim';
  const adminRoute = route === '#admin' || accessPage;
  const showAdminHome = account?.isDashboardAdmin && (!session.member || !route || adminRoute);
  const showAccess = account?.isAdmin && accessPage && !showAdminHome;
  const awaitingRole = Boolean(account && !session.member && !showAdminHome);
  useEffect(() => {
    if (showAdminHome && !adminRoute) window.location.replace('#admin');
  }, [showAdminHome, adminRoute]);
  useEffect(() => {
    if (showAdminHome) document.title = 'Beranda Admin · Ruang Redaksi';
    else if (showAccess) document.title = 'Kelola akses tim · Ruang Redaksi';
    else if (!session?.member) document.title = 'Akses tim · Ruang Redaksi';
  }, [showAdminHome, showAccess, session?.member]);
  useEffect(() => {
    if (!awaitingRole) return;
    const update = () => {if (!document.hidden) refreshAccount().catch(() => {});};
    const timer = setInterval(update, 2500);
    window.addEventListener('focus', update);
    return () => {clearInterval(timer); window.removeEventListener('focus', update);};
  }, [awaitingRole, refreshAccount]);
  async function logout() {
    await api('logout', {}, session?.member?.id);
    window.google?.accounts?.id?.disableAutoSelect();
    await check();
  }
  const login = useCallback(async credential => {
    if (pending.current) return;
    pending.current = true;
    setSigningIn(true);
    setError('');
    try {
      const result = await api('login', {credential});
      if (!result.account) throw Error('Akun belum dapat masuk.');
      if (result.account.isDashboardAdmin && window.location.hash !== '#akses-tim') window.location.replace('#admin');
      setSession(result);
    } catch (cause) {
      await check(cause.message || 'Gagal masuk dengan Google.');
    } finally {
      pending.current = false;
      setSigningIn(false);
    }
  }, [check]);

  const openAdmin = account?.isAdmin ? () => {window.location.hash = 'akses-tim';} : null;
  if (showAdminHome) return <AdminHome key={account.email} account={account} api={api} logout={logout}
    resetSession={check} onBack={session.member ? () => {window.location.hash = 'beranda';} : undefined}>
    <TeamAccessPanel api={api} resetSession={check} onChanged={refreshAccount}/>
  </AdminHome>;
  if (showAccess) return <AccessAdmin key={account.email} account={account} member={session.member}
    api={api} onBack={() => {window.location.hash = 'beranda';}} logout={logout} resetSession={check} onChanged={refreshAccount}/>;
  if (account && session.member && account.status === 'active') return <ConnectedWorkspace key={session.member.id}
    accountId={account.email} member={session.member} resetSession={check} openAdmin={openAdmin} logout={logout}/>;
  if (account) return <main className="team-entry">
    <section className="team-login" aria-labelledby="team-title"><Brand/>
      <h1 id="team-title">{account.status === 'disabled' ? 'Akses dinonaktifkan' : 'Menunggu peran redaksi'}</h1>
      <p className="team-account-email">{account.email}</p>
      <p>{account.status === 'disabled' ? 'Hubungi pengelola Ruang Redaksi untuk meminta akses kembali.'
        : 'Anda sudah masuk. Ruang kerja akan terbuka setelah pengelola menetapkan peran Anda.'}</p>
      {error && <p className="team-signin-error" role="alert">{error}</p>}
      <div className="team-wait-actions">{openAdmin && <Button type="button" onClick={openAdmin}>Kelola akses tim</Button>}
        <Button type="button" variant="outline" onClick={() => logout().catch(cause => setError(cause.message))}>Keluar</Button></div>
      <OfficeSignature/>
    </section>
  </main>;
  return <main className="team-entry">
    <section className="team-login" aria-labelledby="team-title">
      <header className="team-signin-heading">
        <OfficeLogo/>
        <h1 id="team-title">{destination === 'redaksi' ? 'Masuk ke Dashboard Redaksi' : 'Masuk ke ruang kerja'}</h1>
      </header>
      {!destination ? <nav className="team-destinations" aria-label="Pilih dashboard">
        <Button onClick={() => setDestination('redaksi')}><Newspaper/>Dashboard Redaksi<ArrowRight/></Button>
        {studioUrl ? <a href={studioUrl}><Video/>Dashboard Studio<ArrowRight/></a>
          : <Button variant="outline" onClick={() => setDestination('studio')}><Video/>Dashboard Studio<ArrowRight/></Button>}
      </nav> : <>
      {destination === 'studio' ? <p role="status">Alamat masuk Studio belum tersedia.</p> : <div className="team-redaksi-signin">
      {error && <p className="team-signin-error" role="alert">{error}</p>}
      {checking || signingIn ? <p role="status">{signingIn ? 'Memeriksa akun Google…' : 'Memeriksa sesi…'}</p>
        : session?.clientId && session?.nonce
          ? <GoogleButton clientId={session.clientId} nonce={session.nonce} onCredential={login}/>
          : <div className="team-retry">
            {session && <p role="status">Login Google belum tersedia di halaman ini.</p>}
            {localPreview && <a href="https://dashboard-tim.pandanganjogja.com/">Buka login Redaksi produksi</a>}
            <Button variant="outline" onClick={() => check()}>Coba lagi</Button>
          </div>}
      </div>}
      <Button variant="ghost" onClick={() => setDestination('')}>Kembali pilih dashboard</Button>
      </>}
      {previewAllowed && <a className="team-demo-link" href="?mode=demo">Lihat demo dengan data contoh <ArrowRight size={16} aria-hidden="true"/></a>}
    </section>
  </main>;
}
