import {CalendarCheck} from 'lucide-react';
import {SaveForm} from './components/ui/save-form';
import {useRef, useState} from 'react';
import {Button} from './components/ui/button';
import {ConfirmationDialog} from './components/ui/confirmation-dialog';
import {Input} from './components/ui/input';
import PublicationChannelSelect from './PublicationChannelSelect.jsx';
import {todayWib} from './model.js';
import {publicationStatus} from './publication.js';
import './liputan.css';

export default function Publications({task, memberId, onAction, portalContainer, setMessage}) {
  const products = task.products ?? [];
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const trigger = useRef(null);
  const heading = useRef(null);
  const head = memberId === 'widi';
  const editing = form && !form.closed;
  const publishing = form?.mode === 'publish';
  const current = publishing && products.find(product => product.id === form.id);
  const stale = editing && publishing && (!current || current.revision !== form.revision ||
    task.version !== form.version || publicationStatus(task, current) !== 'Siap terbit');
  if (!products.length && (!head || !task.manuscript)) return null;

  function open(mode, product = {}) {
    setForm({...product, mode, id: product.id ?? crypto.randomUUID(), version: task.version});
    setMessage('');
  }
  function close() {
    setForm(previous => previous && {...previous, closed: true});
  }
  async function save(event, requestId) {
    event.preventDefault();
    if (saving.current || !editing || stale) return;
    const fields = {...form, ...Object.fromEntries(new FormData(event.currentTarget))};
    saving.current = true; setBusy(true);
    try {
      await onAction(task.id, 'publication', fields, undefined, '', requestId);
      close();
      setMessage(fields.mode === 'publish' ? 'Tanggal tayang dan tautan tersimpan.' : 'Jadwal produk tersimpan.');
    } finally { saving.current = false; setBusy(false); }
  }

  return <section className="rd-detail-section">
    <h3 ref={heading} tabIndex={-1}>Publikasi per kanal</h3>
    {products.map(product => <article key={product.id} className="rd-product">
      <h4>{product.title}</h4>
      <p>{product.channel} · {product.format} · Versi {product.version}</p>
      <p><strong>{publicationStatus(task, product)}</strong> · Target {product.target}</p>
      {product.published ? <p>Tayang {product.published.date} · <a href={product.published.url} target="_blank" rel="noreferrer">Buka publikasi</a></p> :
        head && (!editing || publishing) && <div className="rd-detail-buttons">
          <Button type="button" variant="outline" onClick={() => open('edit', product)}>Ubah jadwal atau versi</Button>
          {publicationStatus(task, product) === 'Siap terbit' && <Button type="button" onClick={event => {
            trigger.current = event.currentTarget;
            open('publish', product);
          }}>Catat tayang</Button>}
        </div>}
    </article>)}
    {head && !editing && <Button type="button" variant="outline" onClick={() => open('new')}>Jadwalkan produk</Button>}
    {head && editing && !publishing && <SaveForm identifyWrite className="lp-form rd-product" onSubmit={save}>
      <h4>Jadwal produk · Naskah versi {form.version}</h4>
      <label>Judul produk<Input name="title" required defaultValue={form.title} maxLength={200}/></label>
      <PublicationChannelSelect defaultValue={form.channel} portalContainer={portalContainer}/>
      <label>Format<Input name="format" required defaultValue={form.format} placeholder="Misalnya artikel atau video" maxLength={100}/></label>
      <label>Tanggal target<Input name="target" type="date" required defaultValue={form.target}/></label>
      <div className="rd-detail-buttons"><Button type="submit" disabled={busy}>Simpan jadwal</Button>
        <Button type="button" variant="outline" disabled={busy} onClick={() => setForm(null)}>Batal</Button></div>
    </SaveForm>}
    <ConfirmationDialog open={Boolean(head && publishing && editing)} onClose={() => {if (!saving.current) close();}}
      busy={busy} portalContainer={portalContainer} returnFocus={() => trigger.current?.isConnected ? trigger.current : heading.current}
      icon={CalendarCheck} title="Catat tayang" description={publishing ? form.title + ' · ' + form.channel + ' · Versi ' + form.version : ''}>
      {publishing && <SaveForm identifyWrite className="rr-confirm-form" onSubmit={save} aria-busy={busy}>
        <label>Tanggal tayang (WIB)<Input name="date" type="date" required disabled={busy} max={todayWib()} defaultValue={todayWib()}/></label>
        <label>Tautan publikasi HTTPS<Input name="url" type="url" required disabled={busy} placeholder="https://"/></label>
        {stale && !busy && <p role="alert" className="rr-confirm-error">
          Produk telah berubah. Tutup formulir ini dan periksa jadwal terbaru.
        </p>}
        <div className="rr-confirm-actions">
          <Button variant="outline" type="button" data-confirm-cancel disabled={busy} onClick={close}>Batal</Button>
          <Button type="submit" disabled={busy || stale}>{busy ? 'Menyimpan…' : 'Simpan publikasi'}</Button>
        </div>
      </SaveForm>}
    </ConfirmationDialog>
  </section>;
}
