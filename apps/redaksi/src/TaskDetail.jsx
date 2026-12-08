import {SaveForm} from './components/ui/save-form';
import React, { lazy, Suspense, useEffect, useId, useRef, useState } from 'react';
import {Button} from './components/ui/button';
import {ActionNotice} from './components/ui/action-notice';
import {ConfirmationDialog} from './components/ui/confirmation-dialog';
import {Input} from './components/ui/input';
import {Textarea} from './components/ui/textarea';
import { AlertCircle, CalendarDays, Clock3, Check, CheckCheck, FileCheck, FileText, Flag, PencilLine, RotateCcw, Send, UserRound, X } from 'lucide-react';
import { members } from './model.js';
import ReporterCalendar from './ReporterCalendar.jsx';
import Publications from './Publications.jsx';
import {checkedManuscript} from './manuscript.js';
import {listDrafts} from './manuscript-drafts.js';
import {ManuscriptComparison} from './ManuscriptComparison.jsx';
import {ManuscriptReader, ManuscriptView} from './ManuscriptView.jsx';
import './detail.css';

const ManuscriptEditor = lazy(() => import('./ManuscriptEditor.jsx'));

const statusNames = {
  active: 'Aktif', review: 'Menunggu review', revision: 'Perlu revisi', done: 'Selesai',
};
const kindNames = { naskah: 'Naskah', lapangan: 'Liputan lapangan', produksi: 'Produksi' };
const dateFormat = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

function nameOf(id) {
  return members.find(person => person.id === id)?.name ?? id;
}

const submissionDate = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'Asia/Jakarta', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
});
const reviewStates = {
  pending: {label: 'Menunggu pemeriksaan', icon: Clock3},
  revise: {label: 'Perlu revisi', icon: RotateCcw},
  approve: {label: 'Disetujui', icon: CheckCheck},
};

function ManuscriptHistory({entries, initiallyOpen = false}) {
  const ordered = [...entries].sort((a, b) => b.version - a.version);
  return <section className="rd-detail-section ms-history" aria-label="Riwayat kiriman naskah">
    <h3>Riwayat kiriman naskah</h3>
    <ManuscriptComparison entries={ordered}/>
    <ol className="ms-versions">
      {ordered.map((entry, index) => {
        const {review} = entry;
        const state = reviewStates[review?.decision] ?? reviewStates.pending;
        const Icon = state.icon;
        const reviewer = nameOf(review?.author);
        const date = entry.at != null ? new Date(entry.at) : null;
        return <li className="ms-version" data-latest={index === 0} key={entry.version}>
          <div className="ms-version-head">
            <h4>Versi {entry.version}{index === 0 && <span className="ms-latest">Terbaru</span>}</h4>
            <span className="ms-verdict" data-state={review?.decision ?? 'pending'}>
              <Icon size={14} aria-hidden="true"/>{state.label}
            </span>
          </div>
          <p className="ms-byline">Dikirim oleh {nameOf(entry.author)}
            {date && Number.isFinite(date.getTime()) && <> · <time dateTime={date.toISOString()}>{submissionDate.format(date)} WIB</time></>}
          </p>
          {entry.summary && <p className="ms-summary">{entry.summary}</p>}
          {review?.note ? <div className="ms-review-note" data-decision={review.decision}>
            <strong>{review.decision === 'revise' ? 'Catatan revisi' : 'Catatan persetujuan'}{reviewer && ' dari ' + reviewer}</strong>
            <p>{review.note}</p>
          </div> : reviewer && <p className="ms-byline">Diperiksa oleh {reviewer}</p>}
          {entry.link && <a className="ms-submission-link" href={entry.link} target="_blank" rel="noreferrer">Buka tautan hasil kiriman {entry.version}</a>}
          {(entry.manuscriptDoc || entry.manuscript) &&
            <ManuscriptReader doc={entry.manuscriptDoc} text={entry.manuscript} version={entry.version} initiallyOpen={initiallyOpen}/>}
        </li>;
      })}
    </ol>
  </section>;
}

function taskActions(task, memberId) {
  const isManuscript = task.kind === 'naskah';
  const currentAccepted = task.approvedVersion === task.version || task.acceptedVersion === task.version;
  const actions = [];

  if (memberId === 'widi') {
    if (task.status === 'review' && task.owner !== memberId) {
      actions.push({
        key: 'approve', icon: FileCheck, title: isManuscript ? 'Setujui naskah' : 'Terima hasil kerja',
        field: 'Catatan pemeriksaan', confirm: isManuscript ? 'Setujui versi ' + task.version : 'Terima hasil',
        success: isManuscript ? 'Naskah versi ' + task.version + ' disetujui.' : 'Hasil kerja diterima.',
      }, {
        key: 'revise', icon: RotateCcw, title: 'Minta revisi', field: 'Apa yang perlu diperbaiki?',
        required: true, confirm: 'Kirim permintaan revisi', success: 'Permintaan revisi terkirim.',
      });
    }
  }
  if (task.owner === memberId && task.status !== 'done') {
    if (task.status !== 'review') actions.push({
      key: 'submit', icon: Send,
      title: currentAccepted ? 'Kirim versi baru' : task.status === 'revision' ? 'Kirim revisi' : isManuscript ? 'Kirim naskah' : 'Kirim hasil',
      required: true, field: 'Ringkasan hasil', confirm: 'Kirim untuk diperiksa', success: 'Kiriman masuk ke antrean review Widi.',
    }, {
      key: 'progress', icon: PencilLine, title: 'Perbarui progres', field: 'Perkembangan terbaru',
      required: true, confirm: 'Simpan progres', success: 'Progres tersimpan.',
    });
    actions.push({
      key: 'block', icon: Flag, title: task.blocked ? 'Perbarui hambatan' : 'Laporkan hambatan',
      field: 'Apa yang menghambat pekerjaan?', required: true, confirm: 'Simpan hambatan', success: 'Hambatan tercatat.',
    });
  }
  if ((memberId === 'widi' || memberId === task.owner) && task.blocked) actions.push({
    key: 'unblock', icon: CheckCheck, title: 'Tandai hambatan teratasi', field: 'Catatan penyelesaian',
    confirm: 'Simpan penyelesaian', success: 'Hambatan ditandai teratasi.',
  });
  return actions;
}

function editorFor(action, task) {
  if (!action) return null;
  return {action, version: task.version, status: task.status, blocked: task.blocked, open: true};
}

export default function TaskDetail({ task, draftScope, memberId, initialAction, onClose, onAction, calendarEnabled = true }) {
  const dialog = useRef(null);
  const formField = useRef(null);
  const actionTrigger = useRef(null);
  const closeButton = useRef(null);
  const actions = taskActions(task, memberId);
  const [editor, setEditor] = useState(() => editorFor(actions.find(action => action.key === initialAction), task));
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const [note, setNote] = useState('');
  const [link, setLink] = useState('');
  const manuscriptEditor = useRef(null);
  const [localDrafts, setLocalDrafts] = useState([]);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const labelId = useId();
  const inputId = useId();
  const selected = editor?.action;
  const modal = Boolean(selected && ['approve', 'revise', 'submit', 'unblock'].includes(selected.key));
  const inline = editor?.open && !modal;
  const stale = editor?.open && (editor.version !== task.version || editor.status !== task.status ||
    !actions.some(action => action.key === selected.key) ||
    (selected.key === 'unblock' && editor.blocked !== task.blocked));
  const formError = stale && !busy ? 'Tugas telah berubah. Tutup formulir ini dan periksa keadaan terbaru.' : error;
  const shared = memberId !== 'widi' && memberId !== task.owner;
  const isManuscript = task.kind === 'naskah';

  const hasInitialManuscript = isManuscript && !task.submissions?.length && Boolean(task.manuscript || task.manuscriptDoc);
  const initialSubmission = hasInitialManuscript && task.status === 'review';
  const writing = isManuscript && selected?.key === 'submit' && task.owner === memberId;
  useEffect(() => {
    if (!isManuscript || task.owner !== memberId || editor?.open) return;
    let current = true;
    listDrafts(draftScope).then(rows => { if (current) setLocalDrafts(rows); }, () => {});
    return () => { current = false; };
  }, [draftScope, isManuscript, memberId, task.owner, editor?.open]);

  useEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    if (!element.open) element.showModal();
    return () => {
      if (element.open) element.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (inline) formField.current?.focus();
  }, [inline, selected?.key]);

  function startAction(action, trigger) {
    actionTrigger.current = trigger;
    setNote('');
    setLink('');
    setError('');
    setFeedback('');
    setEditor(editorFor(action, task));
  }

  function focusTarget() {
    if (actionTrigger.current?.isConnected) return actionTrigger.current;
    return dialog.current?.querySelector('[data-detail-action="' + selected?.key + '"]') ||
      dialog.current?.querySelector('[data-detail-action]') || closeButton.current;
  }

  function leaveForm() {
    setEditor(previous => previous && {...previous, open: false});
    if (inline) requestAnimationFrame(() => focusTarget()?.focus({preventScroll: true}));
  }

  async function closeEditor() {
    if (saving.current) return;
    try { await manuscriptEditor.current?.flush(); leaveForm(); }
    catch { setError('Draf belum tersimpan. Salin tulisan atau coba simpan lagi sebelum menutup.'); }
  }

  async function save(event, requestId) {
    event.preventDefault();
    if (!editor?.open || stale || saving.current) return;
    const field = writing ? manuscriptEditor.current : null;
    let document;
    let snapshot;
    if (writing) {
      if (!field) { setError('Buka naskah dan tunggu editor siap sebelum mengirim.'); return; }
      try {
        snapshot = field.getDoc();
        document = checkedManuscript(snapshot).doc;
      }
      catch (cause) { setError(cause.message); field.focus(); return; }
    }
    if (selected.required && !note.trim()) {
      setError('Isi catatan untuk menyimpan perubahan.');
      formField.current?.focus();
      return;
    }
    try {
      saving.current = true;
      setBusy(true);
      await field?.flush();
      await onAction(task.id, selected.key, note.trim(), document, selected.key === 'submit' ? link.trim() : '', requestId);
      let message = selected.success;
      try { await field?.remove(snapshot); }
      catch { message += ' Salinan draf lokal yang berubah tetap tersedia.'; }
      setFeedback(message);
      leaveForm();
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }

  const actionForm = selected && <SaveForm identifyWrite className={modal ? 'rr-confirm-form' : undefined} onSubmit={save} aria-busy={busy} noValidate>
    {!modal && <h3>{selected.title}</h3>}
    {writing && <>
      <label htmlFor={inputId + '-manuscript'}>Isi naskah yang dikirim</label>
      <Suspense fallback={<p role="status">Memuat editor naskah…</p>}>
        <ManuscriptEditor control={manuscriptEditor} id={inputId + '-manuscript'} scope={draftScope}
          version={editor.version} status={editor.status} task={task} disabled={busy || stale} onChange={() => setError('')}/>
      </Suspense>
    </>}
    <label htmlFor={inputId}>{selected.field + (selected.required ? '' : ' (opsional)')}</label>
    <Textarea name="note" id={inputId} ref={formField} rows={3} disabled={busy} value={note} required={Boolean(selected.required)}
      aria-invalid={Boolean(formError) || undefined} aria-describedby={formError ? inputId + '-error' : undefined}
      onChange={event => { setNote(event.target.value); setError(''); }} />
    {selected.key === 'submit' && <>
      <label htmlFor={inputId + '-link'}>Tautan hasil HTTPS (opsional)</label>
      <Input name="link" id={inputId + '-link'} type="url" disabled={busy} value={link} onChange={event => {setLink(event.target.value); setError('');}} />
    </>}
    {formError && <p role="alert" className={modal ? 'rr-confirm-error' : 'rd-detail-error'} id={inputId + '-error'}>{formError}</p>}
    <div className={modal ? 'rr-confirm-actions' : 'rd-detail-buttons'}>
      <Button variant="outline" className="min-h-11" type="button" data-confirm-cancel disabled={busy} onClick={closeEditor}>{writing ? 'Tutup' : 'Batal'}</Button>
      <Button className="min-h-11" type="submit" disabled={busy || stale}>{busy ? 'Menyimpan…' : selected.confirm}</Button>
    </div>
  </SaveForm>;

  return (
    <dialog ref={dialog} className="rd-detail" aria-labelledby={labelId}
      onCancel={event => {
        event.preventDefault();
        if (!event.currentTarget.querySelector('[role="alertdialog"]')) onClose();
      }}
      onClick={event => { if (event.target === event.currentTarget && !event.currentTarget.querySelector('[role="alertdialog"]')) onClose(); }}>
      <article className="rd-detail-surface">
        <header className="rd-detail-head">
          <span><FileText size={16} aria-hidden="true" />Detail tugas</span>
          <Button variant="ghost" size="icon" className="rd-detail-close" aria-label="Tutup detail tugas" ref={closeButton} onClick={onClose}><X size={20} /></Button>
        </header>
        <div className="rd-detail-content">
          <div className="rd-detail-intro">
            <p className="rd-detail-project">{task.project}</p>
            <h2 id={labelId}>{task.title}</h2>
            <div className="rd-detail-badges">
              <span className={'rd-detail-badge rd-detail-status-' + task.status}>{statusNames[task.status]}</span>
              {isManuscript && task.approvedVersion === task.version &&
                <span className="rd-detail-badge rd-detail-accepted"><Check size={14} aria-hidden="true" />Versi {task.version} disetujui</span>}
              {!isManuscript && task.acceptedVersion === task.version &&
                <span className="rd-detail-badge rd-detail-accepted"><Check size={14} aria-hidden="true" />Hasil diterima</span>}
              {shared && <span className="rd-detail-shared">Dibagikan kepada Anda</span>}
            </div>
          </div>
          <dl className="rd-detail-facts">
            <div><dt><UserRound size={15} aria-hidden="true" />Pelaksana</dt><dd>{nameOf(task.owner)}</dd></div>
            <div><dt><CalendarDays size={15} aria-hidden="true" />Tenggat</dt><dd><time dateTime={task.due + 'T' + task.time + ':00+07:00'}>
              {dateFormat.format(new Date(task.due + 'T12:00:00Z'))} · {task.time} WIB
            </time></dd></div>
          </dl>
          {calendarEnabled && <ReporterCalendar task={task} memberId={memberId}/>}
          {task.blocked && <div className="rd-detail-blocked">
            <AlertCircle size={17} aria-hidden="true" /><div><strong>Butuh bantuan</strong><p>{task.blocked}</p></div>
          </div>}
          {(task.body || (hasInitialManuscript && !initialSubmission)) && <section className="rd-detail-section">
            <h3>{task.projectId ? 'Hasil yang diminta' : kindNames[task.kind]}{isManuscript ? ' · versi ' + task.version : ''}</h3>
            {task.body && <p className="rd-detail-body">{task.body}</p>}
            {hasInitialManuscript && !initialSubmission &&
              <ManuscriptReader doc={task.manuscriptDoc} text={task.manuscript} version={task.version} initiallyOpen/>}
          </section>}
          {initialSubmission && <ManuscriptHistory initiallyOpen entries={[{
            version: task.version, author: task.owner, manuscript: task.manuscript, manuscriptDoc: task.manuscriptDoc,
          }]}/>}
          {isManuscript && task.submissions?.length > 0 && <ManuscriptHistory entries={task.submissions}/>}
          {!isManuscript && task.submissions?.length > 0 && <section className="rd-detail-section">
            <h3>Kiriman hasil</h3>
            {[...task.submissions].reverse().map(entry => <article key={entry.version}>
              <h4>Kiriman {entry.version} · {nameOf(entry.author)}</h4>
              <p className="rd-detail-body">{entry.summary}</p>
              {entry.link && <a href={entry.link} target="_blank" rel="noreferrer">Buka tautan hasil kiriman {entry.version}</a>}
              {(entry.manuscriptDoc || entry.manuscript) &&
                <ManuscriptReader doc={entry.manuscriptDoc} text={entry.manuscript} version={entry.version}/>}
              <p><strong>{entry.review ? (entry.review.decision === 'approve' ? 'Disetujui' : 'Perlu revisi') + ' · ' + nameOf(entry.review.author) : 'Menunggu pemeriksaan'}</strong></p>
              {entry.review?.note && <p className="rd-detail-body">{entry.review.note}</p>}
            </article>)}
          </section>}
          {task.owner === memberId && isManuscript && !actions.some(action => action.key === 'submit') && localDrafts.map(row =>
            <details key={row.key}><summary>Lihat draf lokal · versi {row.version}</summary><ManuscriptView doc={row.doc}/></details>)}
          {(actions.length > 0 || inline) && <section className="rd-detail-actions" aria-label="Tindakan tugas">
            {!inline ? <div className="rd-detail-buttons">{actions.map((action, index) => {
              const Icon = action.icon;
              return <Button type="button" key={action.key} data-detail-action={action.key} variant={index === 0 ? "default" : "outline"} className="min-h-11"
                onClick={event => startAction(action, event.currentTarget)}>
                <Icon size={15} aria-hidden="true" />{isManuscript && action.key === 'submit' && localDrafts.length ? 'Lanjutkan draf' : action.title}
              </Button>;
            })}</div> : actionForm}
          </section>}
          <ConfirmationDialog open={Boolean(modal && editor.open)} busy={busy}
            portalContainer={dialog} returnFocus={focusTarget} onClose={closeEditor}
            icon={selected?.icon} title={selected?.title} description={task.title + (isManuscript ? ' · Naskah versi ' + (editor?.version ?? task.version) : '')}>
            {modal && actionForm}
          </ConfirmationDialog>
          {isManuscript && <Publications setMessage={setFeedback} portalContainer={dialog} task={task} memberId={memberId} onAction={onAction}/>}
          <ActionNotice message={feedback} setMessage={setFeedback} container={dialog}/>
          {task.notes.length > 0 && <section className="rd-detail-section rd-detail-history">
            <h3>Riwayat tugas</h3>
            <ol>{[...task.notes].reverse().map((entry, index) => (
              <li key={task.notes.length - index}>
                <strong>{nameOf(entry.author)}</strong><p>{entry.text}</p>
              </li>
            ))}</ol>
          </section>}
        </div>
      </article>
    </dialog>
  );
}
