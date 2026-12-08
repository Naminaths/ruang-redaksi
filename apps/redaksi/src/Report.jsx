import {ActionNotice} from './components/ui/action-notice';
import {SaveForm} from './components/ui/save-form';
import {useRef, useState} from 'react';
import {ArrowUpRight, Download, Inbox} from 'lucide-react';
import {Button} from './components/ui/button';
import {Input} from './components/ui/input';
import {Textarea} from './components/ui/textarea';
import {NativeSelect, NativeSelectOption} from './components/ui/native-select';
import {ChannelName} from './PublicationChannelSelect.jsx';
import {makeReport, reportCsv, statuses, weekRange} from './report.js';
import './report.css';

const reportDateFormat = new Intl.DateTimeFormat('id-ID', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'});
const formatDate = day => reportDateFormat.format(new Date(day + 'T00:00:00Z'));
const goalPrefix = 'ruang-redaksi:target-pekan:';

function readGoals() {
  return Object.keys(localStorage).filter(key => key.startsWith(goalPrefix)).sort()
    .map(key => JSON.parse(localStorage.getItem(key)));
}

function ReportEmpty({children}) {
  return <p className="report-empty"><Inbox aria-hidden="true"/><span>{children}</span></p>;
}

export default function Report({tasks, memberId, today, ready, onOpen, team}) {
  const [range, setRange] = useState(() => weekRange(today));
  const [start, end] = range;
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [editing, setEditing] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const goalTrigger = useRef(null);
  const [saving, setSaving] = useState(false);
  const valid = Boolean(start && end && start <= end);
  const report = makeReport(tasks, memberId, start, end, search, status);
  const week = valid ? weekRange(start)[0] : '';
  const goals = valid ? (team ? team.goals : readGoals()).filter(goal => goal.week <= end && weekRange(goal.week)[1] >= start) : [];
  const goal = goals.find(goal => goal.week === week);

  function closeGoalEditor() {
    setEditing(false);
    requestAnimationFrame(() => goalTrigger.current?.focus({preventScroll:true}));
  }

  async function saveGoal(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!data.title.trim() || !data.unit.trim()) {
      setFeedback({text:'Isi nama target dan satuannya.', error:true});
      return;
    }
    try {
      if (saving) return;
      setSaving(true);
      if (team) await team.save('goals', {...data, amount:Number(data.amount), week});
      else localStorage.setItem(goalPrefix + week, JSON.stringify({...data, week}));
      closeGoalEditor();
      setFeedback({text:'Target pekanan tersimpan.'});
    } finally {setSaving(false);}
  }

  function download() {
    const url = URL.createObjectURL(new Blob([reportCsv(report, goals)], {type:'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'laporan-redaksi-' + start + '_' + end + '.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function changeRange(next) {
    setRange(next);
    setEditing(false);
    setFeedback(null);
  }

  return <div className="weekly-report">
    <section className="lp-panel report-filters" aria-label="Filter laporan">
      <div className="report-tools lp-form">
        <label>Dari tanggal
          <Input type="date" value={start} aria-invalid={!valid} aria-describedby={valid ? undefined : 'report-range-error'}
            onChange={event => changeRange([event.target.value, end])}/>
        </label>
        <label>Sampai tanggal
          <Input type="date" value={end} aria-invalid={!valid} aria-describedby={valid ? undefined : 'report-range-error'}
            onChange={event => changeRange([start, event.target.value])}/>
        </label>
        <label>Cari tugas
          <Input type="search" placeholder="Judul atau nama" value={search} onChange={event => setSearch(event.target.value)}/>
        </label>
        <label>Status tugas
          <NativeSelect aria-label="Status tugas" value={status} onChange={event => setStatus(event.target.value)}>
            <NativeSelectOption value="">Semua status</NativeSelectOption>
            {Object.entries(statuses).map(([id, label]) => <NativeSelectOption key={id} value={id}>{label}</NativeSelectOption>)}
          </NativeSelect>
        </label>
      </div>
      {!valid && <p id="report-range-error" className="report-error" role="alert">
        Pilih rentang lengkap dengan tanggal akhir pada atau setelah tanggal awal.
      </p>}
      <div className="report-filter-actions">
        <Button type="button" variant="outline" onClick={() => changeRange(weekRange(today))}>Pekan ini</Button>
        <Button type="button" className="report-primary" disabled={!valid || !ready} onClick={download}>
          <Download aria-hidden="true"/>Unduh CSV
        </Button>
      </div>
    </section>

    {valid && !ready && <p className="report-loading" role="status">Data laporan belum tersedia.</p>}
    {valid && ready && <>
      <section className="lp-panel report-task-list" aria-labelledby="report-task-heading">
        <header className="report-section-head">
          <h2 id="report-task-heading">Tugas <span>({report.work.length})</span></h2>
        </header>
        {report.work.length ? (
          <table className="report-table" role="table" aria-labelledby="report-task-heading">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Judul</th>
                <th role="columnheader" scope="col">Pelaksana</th>
                <th role="columnheader" scope="col">Tenggat</th>
                <th role="columnheader" scope="col">Status</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {report.work.map(({task, owner, review}) => {
                const statusLabel = statuses[task.status];
                const projectId = 'report-task-project-' + task.id;
                return <tr role="row" key={task.id}>
                  <th role="rowheader" scope="row">
                    <Button type="button" variant="link" className="report-link report-task-link" aria-label={task.title}
                      aria-describedby={projectId} onClick={() => onOpen(task)}>
                      <span>{task.title}</span>
                      <small id={projectId}>{task.project}</small>
                    </Button>
                  </th>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Pelaksana</span>
                    {owner}
                  </td>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Tenggat</span>
                    <time dateTime={task.due}>{formatDate(task.due)}</time>
                  </td>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Status</span>
                    <span className="report-status" data-status={task.status}>{statusLabel}</span>
                    {review !== statusLabel && review !== 'Belum ada keputusan' && <small>{review}</small>}
                    {task.blocked && <details className="report-task-blocked">
                      <summary>Hambatan</summary>
                      <small>{task.blocked}</small>
                    </details>}
                  </td>
                </tr>;
              })}
            </tbody>
          </table>
        ) : <ReportEmpty>Tidak ada tugas yang sesuai.</ReportEmpty>}
      </section>

      <section className="lp-panel report-products" aria-labelledby="report-products-heading">
        <header className="report-section-head">
          <h2 id="report-products-heading">Produk terbit <span>({report.products.length})</span></h2>
        </header>
        {report.products.length ? (
          <table className="report-table" role="table" aria-labelledby="report-products-heading">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Judul</th>
                <th role="columnheader" scope="col">Kanal</th>
                <th role="columnheader" scope="col">Tanggal tayang</th>
                <th role="columnheader" scope="col">Tugas asal</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {report.products.map(({task, product}) => (
                <tr role="row" key={task.id + ':' + product.id}>
                  <th role="rowheader" scope="row">
                    <a className="report-link" href={product.published.url} target="_blank" rel="noreferrer">
                      <span>{product.title}</span><ArrowUpRight size={15} aria-hidden="true"/>
                    </a>
                  </th>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Kanal</span>
                    <ChannelName channel={product.channel}/>
                  </td>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Tanggal tayang</span>
                    <time dateTime={product.published.date}>{formatDate(product.published.date)}</time>
                  </td>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Tugas asal</span>
                    <Button type="button" variant="link" className="report-link" onClick={() => onOpen(task)}>{task.title}</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <ReportEmpty>Tidak ada produk yang tayang dalam hasil ini.</ReportEmpty>}
      </section>

      <section className="lp-panel report-targets" aria-labelledby="report-targets-heading">
        <header className="report-section-head">
          <h2 id="report-targets-heading">Target pekanan divisi</h2>
          {!editing && <Button type="button" variant="outline" className="report-target-trigger" ref={goalTrigger}
            onClick={() => { setEditing(true); setFeedback(null); }}>
            Atur target pekan {formatDate(week)}
          </Button>}
        </header>
        {editing && <SaveForm className="lp-form report-target-editor" aria-labelledby="report-editor-heading" onSubmit={saveGoal}>
          <h3 id="report-editor-heading">Pekan mulai <time dateTime={week}>{formatDate(week)}</time></h3>
          <div className="report-goal-fields">
            <label className="report-goal-name">Nama target<Input name="title" defaultValue={goal?.title} required autoFocus/></label>
            <label>Jumlah target<Input type="number" min="0" step="any" name="amount" defaultValue={goal?.amount} required/></label>
            <label>Satuan<Input name="unit" defaultValue={goal?.unit} required/></label>
          </div>
          <label>Catatan capaian<Textarea name="note" rows={3} defaultValue={goal?.note}/></label>
          {feedback?.error && <p className="report-error" role="alert">{feedback.text}</p>}
          <div className="report-form-actions">
            <Button type="button" variant="outline" disabled={saving} onClick={() => { setFeedback(null); closeGoalEditor(); }}>Batal</Button>
            <Button type="submit" className="report-primary" disabled={saving}>Simpan target</Button>
          </div>
        </SaveForm>}
        <ActionNotice message={feedback?.error ? '' : feedback?.text} setMessage={setFeedback}/>
        {goals.length ? (
          <table className="report-table report-target-table" role="table" aria-labelledby="report-targets-heading">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Pekan</th>
                <th role="columnheader" scope="col">Nama target</th>
                <th role="columnheader" scope="col">Jumlah</th>
                <th role="columnheader" scope="col">Satuan</th>
                <th role="columnheader" scope="col">Catatan capaian</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {goals.map(({week, title, amount, unit, note}) => (
                <tr role="row" key={week}>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Pekan mulai</span>
                    <time dateTime={week}>{formatDate(week)}</time>
                  </td>
                  <th role="rowheader" scope="row">
                    <span className="report-mobile-label" aria-hidden="true">Nama target</span>
                    <strong>{title}</strong>
                  </th>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Jumlah</span>
                    {amount}
                  </td>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Satuan</span>
                    {unit}
                  </td>
                  <td role="cell">
                    <span className="report-mobile-label" aria-hidden="true">Catatan capaian</span>
                    <span className="report-target-note">{note || '—'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <ReportEmpty>Belum ada target pada rentang ini.</ReportEmpty>}
      </section>
    </>}
  </div>;
}
