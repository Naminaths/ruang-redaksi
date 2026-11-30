import {useEffect, useRef, useState} from 'react';
import {CalendarDays, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FlaskConical, House, ListTodo, Menu, Share2, X} from 'lucide-react';
import Home from './Home.jsx';
import TaskDetail from './TaskDetail.jsx';
import {createTasks, members, todayWib, updateTask, visibleTasks} from './model.js';

const periods = [['day', 'Hari ini'], ['week', 'Pekan ini'], ['month', 'Bulan ini']];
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
    updateTask(current, event.actor, event.task, event.action, event.text, event.manuscript), original);
  return {key, tasks, events};
}

function initialTasks(day) {
  try { return readWorkspace(day).tasks; }
  catch { return createTasks(day); }
}

function navigation(head) {
  return [
    ['beranda', 'Beranda', House],
    ['antrean', head ? 'Antrean tugas' : 'Tugas saya', ListTodo],
    ['tenggat', 'Tenggat', Clock3],
    head ? ['hambatan', 'Hambatan tim', CircleHelp] : ['dibagikan', 'Dibagikan', Share2]
  ];
}

function NavLinks({items, selected, go}) {
  return <nav className="side-links" aria-label="Navigasi beranda">
    {items.map(([id, label, Icon]) => <a key={id} href={'#' + id}
      aria-current={selected === id ? 'location' : undefined} onClick={event => go(event, id)}>
      <Icon size={19} strokeWidth={1.7} aria-hidden="true"/>{label}
    </a>)}
  </nav>;
}

function Brand() {
  return <div className="brand">
    <span className="brand-mark" aria-hidden="true">pj<span>.</span></span>
    <span><strong>Ruang Redaksi</strong><small>Pandangan Jogja</small></span>
  </div>;
}

function ShellDialog({mode, member, items, selected, go, changeMember, close}) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  return <dialog ref={dialog} className={'shell-dialog ' + (mode === 'menu' ? 'mobile-drawer' : 'member-dialog')}
    aria-labelledby="shell-dialog-title" onCancel={event => {event.preventDefault(); close();}}
    onClick={event => {if (event.target === dialog.current) {
      const rect = dialog.current.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    }}}>
    <div className="shell-dialog-heading">
      <h2 id="shell-dialog-title">{mode === 'menu' ? 'Menu Redaksi' : 'Pilih beranda'}</h2>
      <button type="button" className="icon-button" aria-label="Tutup" onClick={close}><X size={20}/></button>
    </div>
    {mode === 'menu' ? <NavLinks items={items} selected={selected} go={go}/> :
      <ul className="member-list">{members.map(person => <li key={person.id}>
        <button type="button" onClick={() => changeMember(person)} aria-pressed={person.id === member.id}>
          <span aria-hidden="true" className={'member-initial person-' + person.id}>{person.name[0]}</span>
          <span className="member-info"><strong>{person.name}</strong><small>{person.role}</small></span>
          {person.id === member.id && <Check size={18} aria-hidden="true"/>}
        </button>
      </li>)}</ul>}
  </dialog>;
}

export default function App() {
  const [day, setDay] = useState(todayWib);
  const [tasks, setTasks] = useState(() => initialTasks(day));
  const [member, setMember] = useState(previewMember);
  const [section, setSection] = useState(() => window.location.hash.slice(1) || 'beranda');
  const [period, setPeriod] = useState('day');
  const [dialog, setDialog] = useState(null);
  const [detail, setDetail] = useState(null);
  const head = member.id === 'widi';
  const items = navigation(head);
  const currentSection = items.some(([id]) => id === section) ? section : 'beranda';
  const activeTask = detail && visibleTasks(tasks, member.id).find(task => task.id === detail.id);
  const title = 'Beranda ' + member.name;

  useEffect(() => { document.title = title + ' · Ruang Redaksi Pandangan Jogja'; }, [title]);
  useEffect(() => {
    function followLocation() {
      setMember(previewMember());
      setSection(window.location.hash.slice(1) || 'beranda');
      setDetail(null);
      setDialog(null);
    }
    function sync(event) {
      if (event.key === null || event.key === 'pj-redaksi-mandiri:agenda-v1:' + day) setTasks(initialTasks(day));
    }
    function refreshDay() {
      const next = todayWib();
      if (next !== day) {setDay(next); setTasks(initialTasks(next)); setDetail(null);}
    }
    const timer = window.setInterval(refreshDay, 60000);
    window.addEventListener('storage', sync);
    window.addEventListener('popstate', followLocation);
    window.addEventListener('hashchange', followLocation);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', sync);
      window.removeEventListener('popstate', followLocation);
      window.removeEventListener('hashchange', followLocation);
    };
  }, [day]);

  function go(event, id) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setDialog(null);
    setSection(id);
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      const heading = target?.querySelector('h1, h2');
      if (heading) {heading.tabIndex = -1; heading.focus({preventScroll: true});}
      if (id === 'beranda') window.scrollTo(0, 0);
      else target?.scrollIntoView({block: 'start'});
    });
  }

  function changeMember(person) {
    const url = new URL(window.location.href);
    url.searchParams.set('anggota', person.id);
    url.hash = '';
    if (url.href !== window.location.href) history.pushState(null, '', url);
    setMember(person); setSection('beranda'); setPeriod('day'); setDetail(null); setDialog(null);
    window.scrollTo(0, 0);
  }

  function act(taskId, action, text, manuscript) {
    let latest;
    try { latest = readWorkspace(day); }
    catch { throw new Error('Penyimpanan pratinjau tidak dapat dibaca. Coba muat ulang halaman.'); }
    const previous = tasks.find(task => task.id === taskId);
    const actual = latest.tasks.find(task => task.id === taskId);
    if (!actual || actual.version !== previous?.version || actual.status !== previous?.status) {
      setTasks(latest.tasks);
      throw new Error('Tugas telah berubah. Periksa keadaan terbaru sebelum mengirim kembali.');
    }
    const updated = updateTask(latest.tasks, member.id, taskId, action, text, manuscript);
    try {
      window.localStorage.setItem(latest.key, JSON.stringify([...latest.events, {actor: member.id, task: taskId, action, text, manuscript}]));
    } catch { throw new Error('Perubahan belum tersimpan. Periksa ruang penyimpanan browser lalu coba lagi.'); }
    setTasks(updated);
  }

  return <div className="redaksi-shell">
    <a className="skip-link" href="#beranda">Langsung ke beranda</a>
    <aside className="sidebar">
      <Brand/>
      <div className="sidebar-nav"><p>Ruang kerja</p><NavLinks items={items} selected={currentSection} go={go}/></div>
      <div className="local-state"><FlaskConical size={17} aria-hidden="true"/><span>Pratinjau lokal<small>Data contoh</small></span></div>
    </aside>
    <div className="workspace">
      <header className="toolbar">
        <button className="mobile-menu icon-button" aria-label="Buka menu" aria-haspopup="dialog" onClick={() => setDialog('menu')}><Menu size={22}/></button>
        <div className="crumb"><span>Tim Redaksi</span><ChevronRight size={14} aria-hidden="true"/><strong>Beranda</strong></div>
        <div className="mobile-brand"><strong>Ruang Redaksi</strong><small>Pratinjau lokal</small></div>
        <button className="switch-member" aria-label={'Pilih beranda, saat ini ' + member.name} aria-haspopup="dialog" onClick={() => setDialog('members')}>
          <span className={'member-initial person-' + member.id} aria-hidden="true">{member.name[0]}</span>
          <span className="switch-name"><strong>{member.name}</strong><small>{member.role}</small></span>
          <ChevronDown size={15} aria-hidden="true"/>
        </button>
      </header>
      <main id="beranda" className="page-content">
        <div className="page-heading">
          <div><p className="day-line"><CalendarDays size={15} aria-hidden="true"/><time dateTime={day}>{fullDate.format(new Date(day + 'T12:00:00+07:00'))}</time></p>
            <h1>{title}</h1></div>
          <div className="period-picker" role="group" aria-label="Periode agenda">
            {periods.map(([id, label]) => <button type="button" key={id} aria-pressed={period === id} onClick={() => setPeriod(id)}>{label}</button>)}
          </div>
        </div>
        <Home key={member.id} tasks={tasks} memberId={member.id} period={period} day={day}
          onOpen={(task, action) => setDetail({id: task.id, action})}/>
        <footer className="page-footer"><span>Pandangan Jogja</span><span>Data contoh · Waktu Indonesia Barat</span></footer>
      </main>
    </div>
    {dialog && <ShellDialog mode={dialog} member={member} items={items} selected={currentSection} go={go}
      changeMember={changeMember} close={() => setDialog(null)}/>}
    {activeTask && <TaskDetail key={activeTask.id} task={activeTask} memberId={member.id} initialAction={detail.action}
      onAction={act} onClose={() => setDetail(null)}/>}
  </div>;
}
