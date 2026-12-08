import {useEffect, useState} from 'react';
import {Activity, ArrowDown, CalendarDays, ClipboardList, Inbox, LogOut, Newspaper, UsersRound} from 'lucide-react';
import {Brand, OfficeSignature} from './App.jsx';
import {Button} from './components/ui/button';
import {NativeSelect, NativeSelectOption} from './components/ui/native-select';
import {members} from './model.js';
import './admin-home.css';

const fullDate = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta',
});
const eventDate = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta',
});
const metrics = [
  {key:'pendingProposals', label:'Usulan menunggu', Icon:Inbox},
  {key:'openTasks', label:'Tugas terbuka', Icon:ClipboardList},
  {key:'publishedProducts', label:'Produk terbit', Icon:Newspaper},
];

function ActivityRow({event}) {
  const actor = members.find(person => person.id === event.actor);
  const date = new Date(event.at);
  return <li className="ra-event">
    <span aria-hidden="true" className={'member-initial person-' + event.actor}>{actor?.name[0]}</span>
    <div className="ra-event-copy">
      <p><strong>{actor?.name ?? event.actor}</strong> {event.action}</p>
      <span>{event.title}</span>
    </div>
    <time dateTime={date.toISOString()}>{eventDate.format(date)} WIB</time>
  </li>;
}

export default function AdminHome({account, api, resetSession, logout, onBack, children}) {
  const [member, setMember] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [limit, setLimit] = useState(8);
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  useEffect(() => {
    let active = true;
    let loading = false;
    let timer;
    async function refresh() {
      if (!active || loading || document.hidden) return;
      clearTimeout(timer);
      loading = true;
      try {
        const response = await api('admin/activity' + (member ? '?member=' + encodeURIComponent(member) : ''));
        if (!response.summary || !Array.isArray(response.events)) throw Error('Aktivitas belum dapat dimuat.');
        if (active) {setResult({member, ...response}); setError('');}
      } catch (cause) {
        if (active) {
          if ([401,403].includes(cause.status)) resetSession();
          else setError(cause.message || 'Aktivitas belum dapat dimuat.');
        }
      } finally {
        loading = false;
        if (active) timer = setTimeout(refresh, 5000);
      }
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      active = false;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [member, api, resetSession, retry]);

  function filter(value) {
    setMember(value);
    setLimit(8);
    setError('');
  }
  async function signOut() {
    setSigningOut(true);
    setLogoutError('');
    try { await logout(); }
    catch (cause) {setLogoutError(cause.message || 'Gagal keluar. Coba lagi.'); setSigningOut(false);}
  }
  const events = result?.member === member ? result.events : null;
  const selectedName = members.find(person => person.id === member)?.name;
  return <div className="ra-admin">
    <header className="ra-bar">
      <div className="ra-bar-inner">
        <Brand/>
        <div className="ra-session">
          {onBack && <Button type="button" variant="outline" onClick={onBack}>Beranda redaksi</Button>}
          <Button type="button" variant="outline" onClick={signOut} disabled={signingOut}><LogOut aria-hidden="true"/>Keluar</Button>
        </div>
      </div>
    </header>
    <main className="ra-main" id="admin">
      <div className="ra-intro">
        <div>
          <p className="ra-date"><CalendarDays size={16} aria-hidden="true"/>{fullDate.format(new Date())}</p>
          <h1>Beranda Admin</h1>
          <p className="ra-account">{account.email}</p>
        </div>
        <Button asChild className="ra-access-shortcut"><a href="#akses-tim"><UsersRound aria-hidden="true"/>Kelola akses tim<ArrowDown aria-hidden="true"/></a></Button>
      </div>
      {logoutError && <p className="ra-error" role="alert">{logoutError}</p>}
      <dl className="ra-metrics" aria-label="Ringkasan pekerjaan tim">
        {metrics.map(({key,label,Icon}) => <div key={key} className="ra-metric">
          <dt><Icon size={19} strokeWidth={1.8} aria-hidden="true"/>{label}</dt>
          <dd>{result?.summary[key] ?? '—'}</dd>
        </div>)}
      </dl>
      <div className="ra-panels">
        <section className="ra-feed" aria-labelledby="ra-events-title">
          <header className="ra-feed-header">
            <h2 id="ra-events-title">Aktivitas tim</h2>
            <NativeSelect aria-label="Saring aktivitas menurut anggota" value={member} onChange={event => filter(event.target.value)}>
              <NativeSelectOption value="">Semua anggota</NativeSelectOption>
              {members.map(person => <NativeSelectOption value={person.id} key={person.id}>{person.name}</NativeSelectOption>)}
            </NativeSelect>
          </header>
          {error && <div className="ra-error" role="alert"><p>{error}</p>
            <Button variant="outline" onClick={() => {setError(''); setRetry(n => n + 1);}}>Coba lagi</Button></div>}
          {!events && !error && <p className="ra-loading" role="status">Memuat aktivitas…</p>}
          {events?.length === 0 && <div className="ra-empty" role="status"><Activity aria-hidden="true" size={23}/>
            <p>{selectedName ? 'Belum ada aktivitas dari ' + selectedName + '.' : 'Belum ada aktivitas redaksi.'}</p></div>}
          {events?.length > 0 && <>
            <ol className="ra-events">{events.slice(0,limit).map(event => <ActivityRow key={event.id} event={event}/>)}</ol>
            {events.length > limit && <Button className="ra-more" variant="outline" onClick={() => setLimit(n => n + 8)}>Tampilkan lebih banyak</Button>}
          </>}
        </section>
        {children}
      </div>
      <OfficeSignature/>
    </main>
  </div>;
}
