import React, { useState } from 'react';
import {
  ArrowRight, CalendarClock, CheckCheck, ChevronLeft, ChevronRight, CircleAlert,
  ClipboardCheck, Clock3, FilePenLine, FileText, Inbox, Radio, Users,
} from 'lucide-react';
import marketPhoto from '../assets/pasar-beringharjo.jpg';
import { members, agendaRange, periodTasks, priorityTask, visibleTasks } from './model.js';
import {Button} from './components/ui/button';
import {Badge} from './components/ui/badge';
import {SmoothTabList, SmoothTabPanel, useSmoothTabs} from './components/ui/smooth-tabs.jsx';
import './home.css';

const statusNames = {
  active: 'Dikerjakan',
  review: 'Menunggu review',
  revision: 'Perlu revisi',
  done: 'Selesai',
};
const marketPhotoSource = 'https://commons.wikimedia.org/wiki/File:Pasar_Bringharjo.jpg';
const kindIcons = { naskah: FileText, lapangan: Radio, produksi: FilePenLine };
const people = new Map(members.map(member => [member.id, member]));
const shortDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const rangeFormat = new Intl.DateTimeFormat('id-ID', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const periodNames = {day:'Hari', week:'Pekan', month:'Bulan'};
const periodOrder = Object.keys(periodNames);
const periodOptions = periodOrder.map(value => ({value, label: periodNames[value]}));
const queueLabels = {active:'Aktif', review:'Review', done:'Selesai'};
const queueOrder = Object.keys(queueLabels);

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
  return <Badge variant="secondary" className={'rh-status rh-status-' + state}>
    <span aria-hidden="true" />
    {label}
  </Badge>;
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
  return ['Buka tugas'];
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
        <Button className="rh-lead-button" type="button" onClick={() => onOpen(task, action)}>
          {label}<ArrowRight size={16} aria-hidden="true" />
        </Button>
        <div className="rh-lead-meta">
          {head && owner && <span><i className={'rh-person-dot rh-owner-' + task.owner} aria-hidden="true">{owner[0]}</i>{owner}</span>}
          {task.photo && <span><Clock3 size={14} aria-hidden="true" />{dueLabel(task.due, day)}, {task.time} WIB</span>}
        </div>
      </div>
    </div>
    {task.photo ? <figure className="rh-photo">
      <img src={marketPhoto} width={960} height={640} fetchPriority="high" alt="Pintu masuk Pasar Beringharjo di Yogyakarta" />
    </figure> : <div className="rh-due-card">
      <span><CalendarClock size={16} aria-hidden="true" />Tenggat tugas</span>
      <strong>{dueLabel(task.due, day)}</strong>
      <time dateTime={task.due + 'T' + task.time + ':00+07:00'}>{task.time} WIB</time>
    </div>}
  </section>;
}

function Queue({ tasks, head, day, start, end, rangeLabel, onOpen }) {
  const [filter, setFilter] = useState('active');
  const tabs = useSmoothTabs(filter, queueOrder);
  const groups = {
    active: tasks.filter(task => task.status === 'active' || task.status === 'revision'),
    review: tasks.filter(task => task.status === 'review'),
    done: tasks.filter(task => task.status === 'done'),
  };
  const options = queueOrder.map(value => ({value, label: queueLabels[value], count: groups[value].length}));
  const selected = groups[filter].sort(byDeadline);
  const title = head ? 'Antrean tugas' : 'Tugas saya';
  const empty = {
    active:'Tidak ada tugas aktif dalam periode ini.',
    review:'Tidak ada kiriman untuk diperiksa dalam periode ini.',
    done:'Tidak ada tugas selesai dalam periode ini.',
  };

  return <section className="rh-panel rh-queue" id="antrean" aria-labelledby="rh-queue-title">
    <header className="rh-queue-header">
      <div className="rh-queue-heading">
        <h2 id="rh-queue-title">{title}</h2>
        <p>{rangeLabel}</p>
      </div>
      <SmoothTabList tabs={tabs} options={options} onChange={setFilter} label={'Filter ' + title.toLowerCase()}
        className="period-picker rh-filter" countClassName="rh-filter-count"/>
    </header>
    <SmoothTabPanel tabs={tabs}>
      {selected.length ? <ul className="rh-rows">{selected.map(task => {
        const TaskIcon = kindIcons[task.kind] || FileText;
        const workDates = (task.due < start || task.due > end)
          ? (task.allocations ?? []).filter(date => date >= start && date <= end)
          : [];

        return <li key={task.id}>
          <button type="button" className="rh-task-row" onClick={() => onOpen(task)}>
            <span className={'rh-kind rh-kind-' + task.kind}><TaskIcon size={18} strokeWidth={1.7} aria-hidden="true"/></span>
            <span className="rh-row-copy">
              <strong>{task.title}</strong>
              {task.project && <span className="rh-row-project">{task.project}</span>}
              <span className="rh-row-meta">
                {head && <span className="rh-row-owner">{people.get(task.owner)?.name}</span>}
                {workDates.length > 0 && <span>Jadwal kerja {workDates.map(date => dueLabel(date, day)).join(', ')}</span>}
                <time dateTime={task.due + 'T' + task.time + ':00+07:00'}>Tenggat {dueLabel(task.due, day)}, {task.time}</time>
                {task.blocked && <span className="rh-row-warning"><CircleAlert size={12} aria-hidden="true"/>Butuh bantuan</span>}
                {task.due < day && task.status !== 'done' && <span className="rh-row-warning"><Clock3 size={12} aria-hidden="true"/>Lewat tenggat</span>}
              </span>
            </span>
            <Status task={task}/>
            <ChevronRight className="rh-row-arrow" size={16} aria-hidden="true"/>
          </button>
        </li>;
      })}</ul> : <p className="rh-empty rh-queue-empty" role="status">
        <Inbox aria-hidden="true"/>{empty[filter]}
      </p>}
    </SmoothTabPanel>
  </section>;
}

function Deadlines({ tasks, day, start, end, onOpen }) {
  const past = end < day;
  const deadlines = tasks.filter(task => task.due >= start && task.due <= end &&
    (past || (task.due >= day && task.status !== 'done'))).sort(byDeadline);
  return <section className="rh-panel rh-deadlines" id="tenggat" aria-labelledby="rh-deadlines-title">
    <div className="rh-panel-heading"><h2 id="rh-deadlines-title">{past ? 'Tenggat periode ini' : 'Tenggat terdekat'}</h2><CalendarClock aria-hidden="true" size={18}/></div>
    {deadlines.length ? <ol className="rh-timeline">
      {deadlines.slice(0, 4).map(task => <li key={task.id}>
        <button type="button" onClick={() => onOpen(task)}>
          <span className="rh-timeline-time"><time dateTime={task.due + 'T' + task.time + ':00+07:00'}>{task.time}</time>
            <small>{dueLabel(task.due, day)}</small></span>
          <strong>{task.title}</strong>
        </button>
      </li>)}
    </ol> : <p className="rh-empty">{past ? 'Tidak ada tenggat pada periode ini.' : 'Belum ada tenggat mendatang dalam periode ini.'}</p>}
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

export function Home({ tasks, memberId, day, selectedDate = day, period, onPeriodChange, onStep, onCurrent, loading, loadError, onOpen }) {
  const tabs = useSmoothTabs(period, periodOrder);
  const head = memberId === 'widi';
  const accessible = visibleTasks(tasks, memberId);
  const [start,end] = agendaRange(selectedDate, period);
  const visible = periodTasks(accessible, selectedDate, period);
  const own = head ? visible : visible.filter(task => task.owner === memberId);
  const related = head ? visible.filter(task => task.blocked && task.status !== 'done') : visible.filter(task => task.owner !== memberId);
  const outside = accessible.filter(task => !visible.includes(task) && task.status !== 'done').sort(byDeadline);
  const lead = priorityTask(visible, memberId, day);
  const rangeLabel = rangeFormat.formatRange(new Date(start+'T12:00:00Z'), new Date(end+'T12:00:00Z'));
  const periodName = periodNames[period];
  const resetLabel = 'Kembali ke ' + periodName.toLowerCase() + ' ini';
  return <div className="rh-home" id="agenda-periode">
    <section className="rh-period-summary" aria-label="Periode agenda">
      <div role="status" aria-atomic="true">
        <h2>{rangeLabel}</h2>
        {loading || loadError ? null : <p>{own.length} tugas {head ? 'tim' : 'saya'}{!head && related.length > 0 && ' · ' + related.length + ' dibagikan'} · berdasarkan jadwal kerja atau tenggat</p>}
      </div>
      <div className="rh-agenda-controls">
        <SmoothTabList tabs={tabs} options={periodOptions} onChange={onPeriodChange} label="Tampilan agenda"
          className="period-picker" size="sm"/>
        <div className="rh-period-controls" role="group" aria-label="Navigasi tanggal agenda">
          <Button type="button" variant="outline" size="icon" aria-label={periodName+' sebelumnya'}
            title={periodName+' sebelumnya'} onClick={() => onStep(-1)}><ChevronLeft aria-hidden="true"/></Button>
          <Button type="button" variant="outline" onClick={onCurrent} disabled={selectedDate === day}>{resetLabel}</Button>
          <Button type="button" variant="outline" size="icon" aria-label={periodName+' berikutnya'}
            title={periodName+' berikutnya'} onClick={() => onStep(1)}><ChevronRight aria-hidden="true"/></Button>
        </div>
      </div>
    </section>
    <SmoothTabPanel tabs={tabs} persistent>
      {loading || loadError ? (
        <p className="rh-panel rh-data-state" role={loadError ? 'alert' : 'status'}>{loadError || 'Memuat agenda…'}</p>
      ) : <>
        <Spotlight task={lead} head={head} day={day} waiting={own.some(task => task.status === 'review')} onOpen={onOpen}/>
        <div className="rh-grid">
          <Queue key={memberId} tasks={own} head={head} day={day} start={start} end={end} rangeLabel={rangeLabel} onOpen={onOpen}/>
          <div className="rh-aside">
            <Deadlines tasks={own} day={day} start={start} end={end} onOpen={onOpen}/>
            <Related tasks={related} head={head} onOpen={onOpen}/>
          </div>
        </div>
        {outside.length > 0 && <details key={period + start} className="rh-panel rh-outside">
          <summary>Tugas di luar periode ({outside.length})</summary>
          <ul className="lp-assigned">{outside.map(task => <li key={task.id}>
            <button type="button" onClick={() => onOpen(task)}>{task.title}</button>
            <small>{statusNames[task.status]} · {task.due < day ? 'Lewat tenggat' : 'Tenggat'} {dueLabel(task.due, day)}, {task.time} WIB</small>
          </li>)}</ul>
        </details>}
        {lead?.photo && <footer className="rh-photo-credit">
          Foto Pasar Beringharjo oleh <a href={marketPhotoSource} target="_blank" rel="noreferrer">PL09Puryono</a> · CC0
        </footer>}
      </>}
    </SmoothTabPanel>
  </div>;
}

export default Home;
