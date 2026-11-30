import React, { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, CalendarClock, CheckCheck, ChevronRight, CircleAlert,
  ClipboardCheck, Clock3, FilePenLine, FileText, MapPin, Radio, Users,
} from 'lucide-react';
import marketPhoto from '../assets/pasar-beringharjo.jpg';
import { members, periodTasks, priorityTask, visibleTasks } from './model.js';
import './home.css';

const statusNames = {
  active: 'Dikerjakan',
  review: 'Menunggu review',
  revision: 'Perlu revisi',
  done: 'Selesai',
};
const kindIcons = { naskah: FileText, lapangan: Radio, produksi: FilePenLine };
const people = new Map(members.map(member => [member.id, member]));
const shortDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', timeZone: 'UTC' });

function dueLabel(date, day) {
  if (date === day) return 'Hari ini';
  return shortDate.format(new Date(date + 'T12:00:00Z'));
}

function byDeadline(a, b) {
  return a.due.localeCompare(b.due) || a.time.localeCompare(b.time) || a.title.localeCompare(b.title, 'id');
}

function Status({ task }) {
  let state = task.status;
  let label = statusNames[state];
  if (state === 'active' && (task.approvedVersion === task.version || task.acceptedVersion === task.version)) {
    state = 'approved';
    label = task.approvedVersion === task.version ? 'Naskah disetujui' : 'Hasil diterima';
  }
  return <span className={'rh-status rh-status-' + state}>
    <span aria-hidden="true" />
    {label}
  </span>;
}

function leadAction(task, head) {
  if (head) {
    if (task.status === 'review') return [task.kind === 'naskah' ? 'Periksa naskah' : 'Periksa hasil'];
    if (task.blocked) return ['Lihat hambatan'];
    return ['Buka tugas'];
  }
  if (task.status === 'review') return ['Lihat kiriman'];
  if (task.status === 'revision') return ['Kerjakan revisi'];
  if (task.blocked) return ['Lihat hambatan'];
  return ['Perbarui progres', 'progress'];
}

function Spotlight({ task, head, day, waiting, onOpen }) {
  if (!task) return <section className="rh-spot-empty" aria-label="Prioritas pekerjaan">
    <CheckCheck size={25} aria-hidden="true" />
    <div><h2>{head ? 'Antrean prioritas kosong' : waiting ? 'Hasil kerja Anda sedang diperiksa' : 'Belum ada tugas pribadi yang perlu dikerjakan'}</h2>
      <p>{waiting ? 'Buka Review pada daftar tugas untuk melihat kiriman.' : 'Pilih periode lain untuk melihat agenda berikutnya.'}</p></div>
  </section>;
  const [label, action] = leadAction(task, head);
  const HeadingIcon = head ? ClipboardCheck : FilePenLine;
  const owner = people.get(task.owner)?.name;
  const heading = head
    ? task.status === 'review' ? 'Perlu keputusan' : task.blocked ? 'Perlu bantuan' : 'Prioritas tim'
    : 'Tugas berikutnya';
  return <section className={'rh-spot' + (task.photo ? ' rh-spot-photo' : ' rh-spot-plain')} aria-labelledby="rh-lead">
    <div className="rh-spot-copy">
      <div className="rh-spot-label"><HeadingIcon size={17} aria-hidden="true" />{heading}</div>
      <h2 id="rh-lead">{task.title}</h2>
      <div className="rh-spot-context">{task.project}
        {task.kind === 'naskah' && task.version > 0 && <><span aria-hidden="true">·</span>Versi {task.version}</>}
      </div>
      <div className="rh-spot-bottom">
        <button className="rh-lead-button" type="button" onClick={() => onOpen(task, action)}>
          {label}<ArrowRight size={16} aria-hidden="true" />
        </button>
        <div className="rh-lead-meta">
          {owner && <span><i className={'rh-person-dot rh-owner-' + task.owner} aria-hidden="true">{owner[0]}</i>{owner}</span>}
          {task.photo && <span><Clock3 size={14} aria-hidden="true" />{dueLabel(task.due, day)}, {task.time} WIB</span>}
        </div>
      </div>
    </div>
    {task.photo ? <figure className="rh-photo">
      <img src={marketPhoto} alt="Pintu masuk Pasar Beringharjo di Yogyakarta" />
      <figcaption><a href="https://commons.wikimedia.org/wiki/File:Pasar_Bringharjo.jpg" target="_blank" rel="noreferrer"
        aria-label="Buka sumber foto Pasar Beringharjo di Wikimedia Commons (tab baru)">
        <MapPin size={13} aria-hidden="true" />Pasar Beringharjo, Yogyakarta<ArrowUpRight size={12} aria-hidden="true"/>
      </a></figcaption>
    </figure> : <div className="rh-due-card">
      <span><CalendarClock size={16} aria-hidden="true" />Tenggat tugas</span>
      <strong>{dueLabel(task.due, day)}</strong>
      <time dateTime={task.due + 'T' + task.time + ':00+07:00'}>{task.time} WIB</time>
    </div>}
  </section>;
}

function Queue({ tasks, head, day, onOpen }) {
  const [filter, setFilter] = useState('active');
  const active = tasks.filter(task => task.status === 'active' || task.status === 'revision');
  const review = tasks.filter(task => task.status === 'review');
  const selected = (filter === 'review' ? review : active).sort(byDeadline);
  return <section className="rh-panel rh-queue" id="antrean" aria-labelledby="rh-queue-title">
    <div className="rh-panel-heading"><h2 id="rh-queue-title">{head ? 'Antrean tugas' : 'Tugas saya'}</h2></div>
    <div className="rh-filter" role="group" aria-label="Filter antrean tugas">
      {[['active', 'Aktif', active.length], ['review', 'Review', review.length]].map(([key, title, count]) =>
        <button type="button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
          {title}<span>{count}</span></button>)}
    </div>
    {selected.length ? <ul className="rh-rows">{selected.map(task => {
      const TaskIcon = kindIcons[task.kind] || FileText;
      return <li key={task.id}><button type="button" className="rh-task-row" onClick={() => onOpen(task)}>
        <span className={'rh-kind rh-kind-' + task.kind}><TaskIcon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
        <span className="rh-row-copy"><strong>{task.title}</strong>
          <span className="rh-row-meta">
            {head && <span>{people.get(task.owner)?.name}</span>}
            {head && <span aria-hidden="true">·</span>}
            <time dateTime={task.due + 'T' + task.time + ':00+07:00'}>{dueLabel(task.due, day)}, {task.time}</time>
            {task.blocked && <span className="rh-row-warning"><CircleAlert size={12} aria-hidden="true"/>Butuh bantuan</span>}
            {task.due < day && task.status !== 'done' && <span className="rh-row-warning">Lewat tenggat</span>}
          </span>
        </span>
        <Status task={task}/><ChevronRight className="rh-row-arrow" size={16} aria-hidden="true"/>
      </button></li>;
    })}</ul> : <p className="rh-empty">{filter === 'review' ? 'Belum ada hasil yang menunggu review.' : 'Tidak ada tugas aktif dalam periode ini.'}</p>}
  </section>;
}

function Deadlines({ tasks, day, onOpen }) {
  const upcoming = tasks.filter(task => task.status !== 'done' && task.due >= day).sort(byDeadline);
  return <section className="rh-panel rh-deadlines" id="tenggat" aria-labelledby="rh-deadlines-title">
    <div className="rh-panel-heading"><h2 id="rh-deadlines-title">Tenggat terdekat</h2><CalendarClock aria-hidden="true" size={18}/></div>
    {upcoming.length ? <ol className="rh-timeline">
      {upcoming.slice(0, 4).map(task => <li key={task.id}>
        <button type="button" onClick={() => onOpen(task)}>
          <span className="rh-timeline-time"><time dateTime={task.due + 'T' + task.time + ':00+07:00'}>{task.time}</time>
            <small>{dueLabel(task.due, day)}</small></span>
          <strong>{task.title}</strong>
        </button>
      </li>)}
    </ol> : <p className="rh-empty">Belum ada tenggat mendatang dalam periode ini.</p>}
  </section>;
}

function Related({ tasks, head, onOpen }) {
  const heading = head ? 'Butuh bantuan' : 'Dibagikan kepada saya';
  const RelatedIcon = head ? CircleAlert : Users;
  return <section className="rh-panel rh-related" id={head ? 'hambatan' : 'dibagikan'} aria-labelledby="rh-related-title">
    <div className="rh-panel-heading"><h2 id="rh-related-title">{heading}</h2><RelatedIcon size={18} aria-hidden="true"/></div>
    {tasks.length ? <ul className="rh-related-list">
      {tasks.slice().sort(byDeadline).map(task => <li key={task.id}>
        <button type="button" onClick={() => onOpen(task)}>
          <span><strong>{task.title}</strong>
            {head && <span className="rh-blocked-note">{task.blocked}</span>}
            <span className="rh-related-owner">{people.get(task.owner)?.name}{!head && ' · ' + statusNames[task.status]}</span>
          </span><ChevronRight size={16} aria-hidden="true"/>
        </button>
      </li>)}
    </ul> : <p className="rh-empty">{head ? 'Belum ada hambatan aktif.' : 'Belum ada tugas yang dibagikan kepada Anda dalam periode ini.'}</p>}
  </section>;
}

export function Home({ tasks, memberId, day, period, onOpen }) {
  const head = memberId === 'widi';
  const visible = periodTasks(visibleTasks(tasks, memberId), day, period);
  const own = head ? visible : visible.filter(task => task.owner === memberId);
  const related = head ? visible.filter(task => task.blocked && task.status !== 'done') : visible.filter(task => task.owner !== memberId);
  const lead = priorityTask(visible, memberId, day);
  return <div className="rh-home">
    <Spotlight task={lead} head={head} day={day} waiting={own.some(task => task.status === 'review')} onOpen={onOpen}/>
    <div className="rh-grid">
      <Queue key={memberId} tasks={own} head={head} day={day} onOpen={onOpen}/>
      <div className="rh-aside">
        <Deadlines tasks={own} day={day} onOpen={onOpen}/>
        <Related tasks={related} head={head} onOpen={onOpen}/>
      </div>
    </div>
  </div>;
}

export default Home;
