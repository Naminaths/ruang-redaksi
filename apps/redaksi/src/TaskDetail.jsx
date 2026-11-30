import React, { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, CalendarDays, Check, CheckCheck, FileText, Flag, PencilLine, RotateCcw, Send, UserRound, X } from 'lucide-react';
import { members } from './model.js';
import './detail.css';

const statusNames = {
  active: 'Aktif', review: 'Menunggu review', revision: 'Perlu revisi', done: 'Selesai',
};
const kindNames = { naskah: 'Naskah', lapangan: 'Liputan lapangan', produksi: 'Produksi' };
const dateFormat = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

function nameOf(id) {
  return members.find(person => person.id === id)?.name ?? id;
}

function taskActions(task, memberId) {
  const isManuscript = task.kind === 'naskah';
  const currentAccepted = task.approvedVersion === task.version || task.acceptedVersion === task.version;
  const actions = [];

  if (memberId === 'widi') {
    if (task.status === 'review' && task.owner !== memberId) {
      actions.push({
        key: 'approve', icon: Check, title: isManuscript ? 'Setujui naskah' : 'Terima hasil kerja',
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
      field: 'Catatan pengiriman', confirm: 'Kirim untuk diperiksa', success: 'Kiriman masuk ke antrean review Widi.',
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

export default function TaskDetail({ task, memberId, initialAction, onClose, onAction }) {
  const dialog = useRef(null);
  const formField = useRef(null);
  const actionTrigger = useRef(null);
  const closeButton = useRef(null);
  const [actionKey, setActionKey] = useState(initialAction ?? '');
  const [note, setNote] = useState('');
  const [draft, setDraft] = useState(task.manuscript ?? '');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const labelId = useId();
  const inputId = useId();
  const actions = taskActions(task, memberId);
  const selected = actions.find(action => action.key === actionKey);
  const shared = memberId !== 'widi' && memberId !== task.owner;
  const isManuscript = task.kind === 'naskah';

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
    if (selected) formField.current?.focus();
  }, [selected?.key]);

  function startAction(action, trigger) {
    actionTrigger.current = trigger;
    setNote('');
    setDraft(task.manuscript ?? '');
    setError('');
    setFeedback('');
    setActionKey(action.key);
  }

  function leaveForm() {
    setActionKey('');
    setNote('');
    setError('');
    requestAnimationFrame(() => {
      if (!dialog.current?.open) return;
      const trigger = actionTrigger.current;
      if (trigger?.isConnected) trigger.focus();
      else {
        const controls = dialog.current.querySelectorAll('[data-detail-action]');
        const next = Array.from(controls).find(control => control.dataset.detailAction === actionKey);
        (next || controls[0] || closeButton.current)?.focus({ preventScroll: true });
      }
    });
  }

  function save(event) {
    event.preventDefault();
    if (!selected) return;
    if (selected.required && !note.trim()) {
      setError('Isi catatan untuk menyimpan perubahan.');
      formField.current?.focus();
      return;
    }
    try {
      onAction(task.id, selected.key, note.trim(), selected.key === 'submit' && isManuscript ? draft : undefined);
      setFeedback(selected.success);
      leaveForm();
    } catch (failure) {
      setError(failure.message || 'Perubahan belum tersimpan. Coba lagi.');
    }
  }

  return (
    <dialog ref={dialog} className="rd-detail" aria-labelledby={labelId}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <article className="rd-detail-surface">
        <header className="rd-detail-head">
          <span><FileText size={16} aria-hidden="true" />Detail tugas</span>
          <button className="rd-detail-close" aria-label="Tutup detail tugas" ref={closeButton} onClick={onClose}><X size={20} /></button>
        </header>
        <div className="rd-detail-content">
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
          <dl className="rd-detail-facts">
            <div><dt><UserRound size={15} aria-hidden="true" />Pelaksana</dt><dd>{nameOf(task.owner)}</dd></div>
            <div><dt><CalendarDays size={15} aria-hidden="true" />Tenggat</dt><dd><time dateTime={task.due + 'T' + task.time + ':00+07:00'}>
              {dateFormat.format(new Date(task.due + 'T12:00:00Z'))} · {task.time} WIB
            </time></dd></div>
          </dl>
          {task.blocked && <div className="rd-detail-blocked">
            <AlertCircle size={17} aria-hidden="true" /><div><strong>Butuh bantuan</strong><p>{task.blocked}</p></div>
          </div>}
          {task.body && <section className="rd-detail-section">
            <h3>{kindNames[task.kind]}{isManuscript ? ' · versi ' + task.version : ''}</h3>
            <p className="rd-detail-body">{task.body}</p>
            {isManuscript && task.manuscript && <p className="rd-detail-manuscript">{task.manuscript}</p>}
          </section>}
          {actions.length > 0 && <section className="rd-detail-actions" aria-label="Tindakan tugas">
            {!selected ? <div className="rd-detail-buttons">{actions.map((action, index) => {
              const Icon = action.icon;
              return <button type="button" key={action.key} data-detail-action={action.key} className={'rd-detail-action' + (index === 0 ? ' primary' : '')}
                onClick={event => startAction(action, event.currentTarget)}>
                <Icon size={15} aria-hidden="true" />{action.title}
              </button>;
            })}</div> : <form onSubmit={save} noValidate>
              <h3>{selected.title}</h3>
              {isManuscript && selected.key === 'submit' && <>
                <label htmlFor={inputId + '-manuscript'}>Isi naskah yang dikirim</label>
                <textarea id={inputId + '-manuscript'} rows={8} required value={draft}
                  onChange={event => { setDraft(event.target.value); setError(''); }}/>
              </>}
              <label htmlFor={inputId}>{selected.field}{!selected.required && <span> (opsional)</span>}</label>
              <textarea id={inputId} ref={formField} rows={3} value={note} required={Boolean(selected.required)}
                aria-invalid={Boolean(error) || undefined} aria-describedby={error ? inputId + '-error' : undefined}
                onChange={event => { setNote(event.target.value); setError(''); }} />
              {error && <p role="alert" className="rd-detail-error" id={inputId + '-error'}>{error}</p>}
              <div className="rd-detail-buttons">
                <button className="rd-detail-action primary" type="submit">{selected.confirm}</button>
                <button className="rd-detail-action" type="button" onClick={leaveForm}>Batal</button>
              </div>
            </form>}
          </section>}
          {feedback && <p role="status" className="rd-detail-feedback"><Check size={16} aria-hidden="true" />{feedback}</p>}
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
