import {useCallback, useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {animate} from 'motion/mini';
import {LayoutGroup, LazyMotion} from 'motion/react';
import * as m from 'motion/react-m';
import {usePrefersReducedMotion} from './lib/usePrefersReducedMotion';
import officeLogo from '../assets/pandangan-jogja.jpeg';
import {CalendarDays, ChartNoAxesColumnIncreasing, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FlaskConical, UsersRound, LogOut, Newspaper, House, ListTodo, Menu, Share2, X} from 'lucide-react';
import {Button} from './components/ui/button';
import {useProposals} from './useProposals.js';
import NotificationBell from './NotificationBell.jsx';
import {useReporterCalendarSync} from './ReporterCalendar.jsx';
import {readProposals, saveProposal} from './liputan.js';
import Liputan from './Liputan.jsx';
import Report from './Report.jsx';
import Calendar from './Calendar.jsx';
import Home from './Home.jsx';
import TaskDetail from './TaskDetail.jsx';
import {createTasks, members, shiftAgendaDate, todayWib, updateTask, visibleTasks} from './model.js';

const fullDate = new Intl.DateTimeFormat('id-ID', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta'});

function previewMember() {
  const id = new URLSearchParams(window.location.search).get('anggota');
  return members.find(person => person.id === id) || members[0];
}

function readWorkspace(day) {
  const original = createTasks(day);
  const key = 'pj-redaksi-mandiri:agenda-v1:' + day;
  const stored = window.localStorage.getItem(key);
  if (stored === null) return {key, tasks: original, events: []};
  const events = JSON.parse(stored);
  const tasks = events.reduce((current, event) =>
    updateTask(current, event.actor, event.task, event.action, event.action === 'submit' && !event.text && event.link === undefined ? 'Kiriman lama tanpa ringkasan.' : event.text, event.manuscript, event.link, event.at ?? null), original);
  return {key, tasks, events};
}

function initialTasks(day) {
  try { return readWorkspace(day).tasks; }
  catch { return createTasks(day); }
}

function navigation(head) {
  return [
    ['beranda', 'Beranda', House],
    ['liputan', 'Liputan', Newspaper],
    ['kalender', 'Kalender terbit', CalendarDays],
    ...(head ? [['laporan', 'Laporan mingguan', ChartNoAxesColumnIncreasing]] : []),
    ['antrean', head ? 'Antrean tugas' : 'Tugas saya', ListTodo],
    ['tenggat', 'Tenggat', Clock3],
    head ? ['hambatan', 'Hambatan tim', CircleHelp] : ['dibagikan', 'Dibagikan', Share2]
  ];
}

function focusDestination(id, scroll) {
  const target = document.getElementById(id);
  if (!target) return;
  const heading = target.querySelector('h1, h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
  }
  if (scroll) {
    if (target.tagName === 'MAIN') window.scrollTo(0, 0);
    else target.scrollIntoView({block: 'start'});
  }
}

const loadNavMotion = () => import('./components/ui/smooth-tab-features').then(module => module.default);
const markerTransition = {layout: {duration: 0.2, ease: [0.22, 0.68, 0.25, 1]}, opacity: {duration: 0}};

function NavLinks({items, selected, go}) {
  const group = useId();
  const reduceMotion = usePrefersReducedMotion();
  return <LazyMotion features={loadNavMotion}><LayoutGroup id={group}>
    <nav className="side-links" aria-label="Navigasi ruang kerja">
      {items.map(([id, label, Icon]) => <a key={id} href={'#' + id}
        className={id === 'antrean' ? 'side-shortcuts-start' : undefined}
        aria-current={selected === id ? 'location' : undefined} onClick={event => go(event, id)}>
        {selected === id && (reduceMotion
          ? <span aria-hidden="true" className="side-marker"/>
          : <m.span aria-hidden="true" className="side-marker" layoutId="active-menu" transition={markerTransition}/>)}
        <Icon size={19} strokeWidth={1.7} aria-hidden="true"/>{label}
      </a>)}
    </nav>
  </LayoutGroup></LazyMotion>;
}

function OfficeLogo() {
  return <span className="office-logo"><img src={officeLogo} alt="Pandangan Jogja" width="1080" height="1080"/></span>;
}

export function Brand() {
  return <strong className="brand">Ruang Redaksi</strong>;
}

export function OfficeSignature() {
  return <footer className="office-signature"><OfficeLogo/></footer>;
}

function ProfilePicker({member, changeMember, close}) {
  const marker = useRef(null);
  const fromTop = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (fromTop.current === null) return;
    if (reduceMotion) { close(); return; }
    const offset = fromTop.current - marker.current.getBoundingClientRect().top;
    const movement = animate(marker.current, {transform: ['translateY(' + offset + 'px)', 'none']}, {
      ...markerTransition.layout, onComplete: close
    });
    return () => movement.cancel();
  }, [member.id, reduceMotion, close]);

  function choose(person) {
    if (person.id === member.id) { close(); return; }
    fromTop.current = marker.current.getBoundingClientRect().top;
    changeMember(person);
  }

  return <ul className="member-list">{members.map(person => {
    const active = person.id === member.id;
    return <li key={person.id}>
      <button type="button" onClick={() => choose(person)} aria-pressed={active}>
        {active && <span ref={marker} className="side-marker" aria-hidden="true"/>}
        <span aria-hidden="true" className={'member-initial person-' + person.id}>{person.name[0]}</span>
        <span className="member-info"><strong>{person.name}</strong><small>{person.role}</small></span>
        {active && <span className="member-active"><Check size={15} aria-hidden="true"/>Aktif</span>}
      </button>
    </li>;
  })}</ul>;
}

function ShellDialog({mode, open = true, member, items, selected, go, changeMember, team, close}) {
  const isMenu = mode === 'menu';
  const titleId = isMenu ? 'mobile-menu-title' : 'account-dialog-title';
  const dialog = useRef(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function signOut() {
    setBusy(true);
    setError('');
    try { await team.logout(); }
    catch (cause) { setError(cause.message || 'Gagal keluar. Coba lagi.'); setBusy(false); }
  }
  useLayoutEffect(() => {
    if (!open) return;
    const el = dialog.current;
    el.showModal();
    el.querySelector('.member-list [aria-pressed="true"]')?.focus();
    return () => el.close();
  }, [open]);
  return <dialog ref={dialog} id={isMenu ? 'mobile-menu' : 'account-menu'} inert={!open || undefined}
    className={'shell-dialog ' + (isMenu ? 'mobile-drawer' : 'member-dialog')}
    aria-labelledby={titleId} onCancel={event => {event.preventDefault(); close();}}
    onClick={event => {if (event.target === dialog.current) {
      const rect = dialog.current.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    }}}>
    <div className="shell-dialog-heading">
      <h2 id={titleId}>{isMenu ? 'Menu Redaksi' : team ? 'Akun tim' : 'Pilih profil'}</h2>
      <Button type="button" variant="ghost" size="icon" className="icon-button" aria-label="Tutup" onClick={close}><X className="size-5" size={20}/></Button>
    </div>
    {isMenu ? <>
      <NavLinks items={items} selected={selected} go={go}/>
      <div className="nav-signature"><OfficeLogo/></div>
    </> : team ? <div className="team-account">
      <div><p className="team-account-name">{member.name}</p><p>{member.role}</p></div>
      {team.openAdmin && <Button type="button" variant="outline" onClick={team.openAdmin}><UsersRound size={16}/>Kelola akses tim</Button>}
      <Button type="button" variant="outline" disabled={busy} onClick={signOut}><LogOut size={16}/>Keluar</Button>
      {error && <p className="team-account-error" role="alert">{error}</p>}
    </div> :
      <ProfilePicker member={member} changeMember={changeMember} close={close}/>}
  </dialog>;
}

const greetings = {
  pagi: {text: 'Selamat pagi', emoji: '🌅'},
  siang: {text: 'Selamat siang', emoji: '☀️'},
  sore: {text: 'Selamat sore', emoji: '🌇'},
  malam: {text: 'Selamat malam', emoji: '🌙'},
};

function timeGreeting(now = new Date()) {
  const hour = now.getHours();
  if (hour < 4 || hour >= 18) return greetings.malam;
  if (hour < 11) return greetings.pagi;
  if (hour < 15) return greetings.siang;
  return greetings.sore;
}

export default function App({team = null}) {
  const demo = team === null;
  const [greeting, setGreeting] = useState(timeGreeting);
  const [day, setDay] = useState(todayWib);
  const [tasks, setTasks] = useState(() => demo ? initialTasks(day) : []);
  const [demoMember, setMember] = useState(() => demo ? previewMember() : null);
  const member = demo ? demoMember : team.member;
  const [section, setSection] = useState(() => window.location.hash.slice(1) || 'beranda');
  const [period, setPeriod] = useState('day');
  const [browsing, setBrowsing] = useState(null);
  const selectedDate = browsing?.date ?? day;
  function stepAgenda(direction) {
    setBrowsing(previous => {
      const anchor = previous?.date ?? day;
      const preferredDay = previous?.preferredDay ?? Number(anchor.slice(-2));
      const date = shiftAgendaDate(anchor, period, direction, preferredDay);
      return {date, preferredDay: period === 'month' ? preferredDay : Number(date.slice(-2))};
    });
  }
  const [dialog, setDialog] = useState(null);
  const closeDialog = useCallback(() => setDialog(null), []);
  useEffect(() => {
    if (dialog !== 'menu') return;
    const mobile = window.matchMedia('(max-width: 920px)');
    function closeOnDesktop() {
      if (!mobile.matches) setDialog(null);
    }
    closeOnDesktop();
    mobile.addEventListener('change', closeOnDesktop);
    return () => mobile.removeEventListener('change', closeOnDesktop);
  }, [dialog]);
  const [detail, setDetail] = useState(null);
  const head = member.id === 'widi';
  const items = navigation(head);
  const currentSection = items.some(([id]) => id === section) ? section : 'beranda';
  const demoProposals = useProposals(demo);
  const {rows, error:projectError} = demo ? demoProposals : team;
  const projectTasks = (rows || []).flatMap(row=>row.project?.tasks || []);
  const allTasks = [...tasks,...projectTasks];
  useReporterCalendarSync(allTasks, demo ? null : member.id);
  const activeTask = detail && visibleTasks(allTasks, member.id).find(task => task.id === detail.id);
  const coverage = currentSection === 'liputan';
  const calendar = currentSection === 'kalender';
  const reporting = currentSection === 'laporan' && head;
  const page = reporting || calendar || coverage ? currentSection : 'beranda';
  const title = reporting ? 'Laporan mingguan' : calendar ? 'Kalender terbit' : coverage ? 'Liputan' : 'Beranda ' + member.name;
  const main = useRef(null);
  const previousPage = useRef(page);
  const previousSection = useRef(currentSection);
  const clickedDestination = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const homeAnchor = currentSection !== page;
  const destinationReady = !homeAnchor || (rows !== null && !projectError);

  useLayoutEffect(() => {
    const changed = previousPage.current !== page;
    previousPage.current = page;
    if (!changed || homeAnchor || reduceMotion) return;
    const animation = animate(main.current, {opacity: [0.72, 1], transform: ['translateY(6px)', 'none']},
      {duration: 0.18, ease: [0.22, 0.68, 0.25, 1]});
    return () => animation.cancel();
  }, [page, homeAnchor, reduceMotion]);

  useLayoutEffect(() => {
    if (!destinationReady) return;
    const changed = previousSection.current !== currentSection;
    const scroll = homeAnchor || clickedDestination.current === currentSection;
    previousSection.current = currentSection;
    clickedDestination.current = null;
    if (changed || scroll) focusDestination(currentSection, scroll);
  }, [currentSection, destinationReady, homeAnchor]);

  useEffect(() => { document.title = title + ' · Ruang Redaksi Pandangan Jogja'; }, [title]);
  useEffect(() => {
    let historyFocusFrame;
    function followLocation(event) {
      const hash = window.location.hash;
      const id = hash.slice(1) || 'beranda';
      clickedDestination.current = null;
      if (demo) setMember(previewMember());
      setSection(id);
      setDetail(null);
      setDialog(null);
      if (event.type === 'hashchange') {
        // Fragment navigation can move focus to body after the dialog has closed.
        cancelAnimationFrame(historyFocusFrame);
        historyFocusFrame = requestAnimationFrame(() => {
          if (window.location.hash === hash && document.activeElement === document.body) focusDestination(id, false);
        });
      }
    }
    function sync(event) {
      if (event.key === null || event.key === 'pj-redaksi-mandiri:agenda-v1:' + day) setTasks(initialTasks(day));
    }
    function refreshClock() {
      const now = new Date();
      setGreeting(timeGreeting(now));
      const next = todayWib(now);
      if (next !== day) {setDay(next); if (demo) setTasks(initialTasks(next)); setDetail(null);}
    }
    const timer = window.setInterval(refreshClock, 60000);
    window.addEventListener('focus', refreshClock);
    if (demo) window.addEventListener('storage', sync);
    window.addEventListener('popstate', followLocation);
    window.addEventListener('hashchange', followLocation);
    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(historyFocusFrame);
      window.removeEventListener('focus', refreshClock);
      window.removeEventListener('storage', sync);
      window.removeEventListener('popstate', followLocation);
      window.removeEventListener('hashchange', followLocation);
    };
  }, [day, demo]);

  function go(event, id) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setDialog(null);
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    if (id === currentSection) {
      requestAnimationFrame(() => {
        if (location.hash === '#' + id) focusDestination(id, true);
      });
    } else {
      clickedDestination.current = id;
      setSection(id);
    }
  }

  function changeMember(person) {
    const url = new URL(window.location.href);
    url.searchParams.set('anggota', person.id);
    const destination = page === 'laporan' && person.id !== 'widi' ? 'beranda' : page;
    url.hash = destination === 'beranda' ? '' : destination;
    if (url.href !== window.location.href) history.pushState(null, '', url);
    setMember(person); setSection(destination); setPeriod('day'); setBrowsing(null); setDetail(null);
    window.scrollTo(0, 0);
  }

  async function openNotificationTask(id) {
    const task = visibleTasks(allTasks, member.id).find(item => item.id === id);
    if (!task) return false;
    if (task.projectId) {
      const current = (demo ? await readProposals() : (await team.refresh()).rows).find(row => row.id === task.projectId);
      if (!visibleTasks(current?.project?.tasks ?? [], member.id).some(item => item.id === id)) return false;
    }
    setDetail({id});
    return true;
  }

  function act(taskId, action, text, manuscript, link = '', requestId) {
    if (!demo) {
      if (!activeTask || activeTask.id !== taskId) throw Error('Tugas sudah tidak dapat diakses.');
      return team.save('tasks/' + encodeURIComponent(taskId) + '/action',
        {requestId, action, text, manuscript, link, version:activeTask.version, status:activeTask.status});
    }
    const at = Date.now();
    if (activeTask?.projectId && activeTask.id===taskId) {
      return saveProposal(activeTask.projectId, row => {
        const list=row?.project?.tasks || [];
        const current=list.find(item=>item.id===taskId);
        if(current?.version!==activeTask.version || current.status!==activeTask.status) throw Error('Tugas telah berubah. Periksa kembali sebelum menyimpan.');
        return {...row, project:{...row.project,tasks:updateTask(list,member.id,taskId,action,text,manuscript,link,at)}};
      });
    }
    let latest;
    try { latest = readWorkspace(day); }
    catch { throw new Error('Penyimpanan pratinjau tidak dapat dibaca. Coba muat ulang halaman.'); }
    const previous = tasks.find(task => task.id === taskId);
    const actual = latest.tasks.find(task => task.id === taskId);
    if (!actual || actual.version !== previous?.version || actual.status !== previous?.status) {
      setTasks(latest.tasks);
      throw new Error('Tugas telah berubah. Periksa keadaan terbaru sebelum mengirim kembali.');
    }
    const updated = updateTask(latest.tasks, member.id, taskId, action, text, manuscript, link, at);
    try {
      window.localStorage.setItem(latest.key, JSON.stringify([...latest.events, {actor: member.id, task: taskId, action, text, manuscript, link, at}]));
    } catch { throw new Error('Perubahan belum tersimpan. Periksa ruang penyimpanan browser lalu coba lagi.'); }
    setTasks(updated);
  }

  return <div className="redaksi-shell">
    <a className="skip-link" href={'#'+page}>Langsung ke konten</a>
    <aside className="sidebar">
      <strong className="sidebar-title">Ruang Redaksi</strong>
      <div className="sidebar-nav"><p>Ruang kerja</p><NavLinks items={items} selected={currentSection} go={go}/></div>
      <div className="nav-signature">
        <OfficeLogo/>
        <div className="local-state">{demo ? <FlaskConical size={17} aria-hidden="true"/> : <UsersRound size={17} aria-hidden="true"/>}
          <span>{demo ? 'Pratinjau lokal' : 'Ruang kerja tim'}<small>{demo ? 'Data contoh' : 'Data bersama'}</small></span>
        </div>
      </div>
    </aside>
    <div className="workspace">
      <header className="toolbar">
        <Button type="button" variant="ghost" size="icon" className="mobile-menu icon-button" aria-label="Buka menu" aria-controls="mobile-menu" aria-haspopup="dialog" aria-expanded={dialog === 'menu'} onClick={() => setDialog('menu')}><Menu className="size-[22px]" size={22}/></Button>
        <div className="crumb"><span>Tim Redaksi</span><ChevronRight size={14} aria-hidden="true"/><strong>{page === 'beranda' ? 'Beranda' : title}</strong></div>
        <div className="mobile-brand"><strong>Ruang Redaksi</strong><small>{demo ? 'Pratinjau lokal' : 'Ruang kerja tim'}</small></div>
        <NotificationBell key={member.id} tasks={allTasks} memberId={member.id} day={day} team={team} onOpen={openNotificationTask}/>
        <Button type="button" variant="ghost" className="switch-member" aria-label={demo ? 'Pilih profil, saat ini ' + member.name : 'Akun tim ' + member.name} aria-haspopup="dialog" aria-expanded={dialog === 'members'} aria-controls={dialog === 'members' ? 'account-menu' : undefined} onClick={() => setDialog('members')}>
          <span className={'member-initial person-' + member.id} aria-hidden="true">{member.name[0]}</span>
          <span className="switch-name"><strong>{member.name}</strong><small>{member.role}</small></span>
          <ChevronDown className="size-[15px]" size={15} aria-hidden="true"/>
        </Button>
      </header>
      <main ref={main} id={page} className="page-content">
        <div className="page-heading">
          <div><p className="day-line"><CalendarDays size={15} aria-hidden="true"/><time dateTime={day}>{fullDate.format(new Date(day + 'T12:00:00+07:00'))}</time></p>
            <h1>{page === 'beranda'
              ? <>{greeting.text}<span className="greeting-emoji" aria-hidden="true">&nbsp;{greeting.emoji}</span>, {member.name}</>
              : title}</h1></div>
        </div>
        {page !== 'beranda' && projectError && <p role="alert">{projectError}</p>}
        {reporting ? <Report team={team} tasks={allTasks} memberId={member.id} today={day} ready={rows !== null && !projectError} onOpen={task => setDetail({id:task.id})}/> : calendar ? <Calendar tasks={allTasks} memberId={member.id} today={day} loading={rows === null && !projectError} onOpen={task => setDetail({id:task.id})}/> : coverage ? <Liputan team={team} key={member.id} member={member} rows={rows} onOpen={task=>setDetail({id:task.id})}/> : <Home key={member.id} tasks={allTasks} memberId={member.id} period={period} day={day}
          selectedDate={selectedDate} onPeriodChange={setPeriod} onStep={stepAgenda} onCurrent={() => setBrowsing(null)} loading={rows === null} loadError={projectError}
          onOpen={(task, action) => setDetail({id: task.id, action})}/>}
        <footer className="page-footer"><span>Pandangan Jogja</span>{demo && <a className="demo-return" href="?">Masuk ke ruang kerja tim</a>}
          <span>{demo ? 'Data contoh' : 'Data tim'} · Waktu Indonesia Barat</span></footer>
      </main>
    </div>
    <ShellDialog mode="menu" open={dialog === 'menu'} items={items} selected={currentSection}
      go={go} close={() => setDialog(null)}/>
    <div className="mobile-menu-scrim" aria-hidden="true"/>
    {dialog === 'members' && <ShellDialog mode="members" member={member} changeMember={changeMember}
      team={team} close={closeDialog}/>}
    {activeTask && <TaskDetail draftScope={JSON.stringify([demo ? 'demo' : 'team', team?.accountId ?? '', member.id, activeTask.id])}
      calendarEnabled={!demo} key={JSON.stringify([member.id,activeTask.id,team?.accountId])} task={activeTask} memberId={member.id} initialAction={detail.action}
      onAction={act} onClose={() => setDetail(null)}/>}
  </div>;
}
