import {SaveForm} from './components/ui/save-form';
import {useRef, useState} from 'react';
import {ChevronRight, Plus} from 'lucide-react';
import {Button} from './components/ui/button';
import {Input} from './components/ui/input';
import {Textarea} from './components/ui/textarea';
import {NativeSelect, NativeSelectOption} from './components/ui/native-select';
import {members, visibleTasks} from './model.js';
import {assignTask, saveProposal} from './liputan.js';

const date = new Intl.DateTimeFormat('id-ID', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'});

export default function ProjectAssignments({row, member, onOpen, team, setMessage}) {
  const [dateCount, setDateCount] = useState(0);
  const [formId, setFormId] = useState(null);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const isLead = member.id === 'widi';
  const tasks = visibleTasks(row.project.tasks || [], member.id);
  const products = tasks.flatMap(task => task.products ?? []);

  async function submit(event) {
    event.preventDefault();
    if (lock.current) return;
    const data = new FormData(event.currentTarget);
    const fields = {...Object.fromEntries(data), allocations:data.getAll('allocation').filter(Boolean), id:formId};
    delete fields.allocation;

    lock.current = true;
    setBusy(true);
    try {
      if (team) await team.save('proposals/' + encodeURIComponent(row.id) + '/tasks', fields);
      else await saveProposal(row.id, current => assignTask(current, member.id, fields));
      setFormId(null);
      setMessage('Tugas diberikan kepada ' + members.find(person => person.id === fields.owner).name + '.');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <section className="lp-assignments" aria-label={'Penugasan ' + row.title}>
      <div className="lp-assignment-heading">
        <div>
          <h4>Penugasan</h4>
          {products.length > 0 && <p>{products.filter(product => product.published).length} dari {products.length} produk terbit</p>}
        </div>
        {isLead && !formId && <Button type="button" variant="outline" onClick={() => {
          setDateCount(0);
          setFormId(crypto.randomUUID());
          setMessage('');
        }}>
          <Plus aria-hidden="true"/>Buat penugasan
        </Button>}
      </div>

      {tasks.length ? <ul className="lp-project-tasks">{tasks.map(task => (
        <li key={task.id}>
          <Button type="button" variant="ghost" className="lp-project-task" aria-label={task.title} onClick={() => onOpen(task)}>
            <span>
              <strong>{task.title}</strong>
              <span className="lp-meta">
                {members.find(person => person.id === task.owner)?.name} <span aria-hidden="true">·</span>{' '}
                <time dateTime={task.due + 'T' + task.time + '+07:00'}>Tenggat {date.format(Date.parse(task.due))}, {task.time} WIB</time>
              </span>
            </span>
            <ChevronRight aria-hidden="true"/>
          </Button>
        </li>
      ))}</ul> : <p className="lp-no-tasks">{isLead ? 'Belum ada penugasan.' : 'Belum ada tugas untuk Anda.'}</p>}

      {isLead && formId && (
        <SaveForm className="lp-form lp-inline-form" onSubmit={submit}>
          <label>Judul tugas<Input name="title" maxLength={200} required autoFocus/></label>
          <div className="lp-fields">
            <label>Pelaksana
              <NativeSelect name="owner" required defaultValue="">
                <NativeSelectOption value="">Pilih anggota</NativeSelectOption>
                {members.filter(person => person.id !== 'widi' && (!team || team.memberIds.includes(person.id))).map(person => (
                  <NativeSelectOption key={person.id} value={person.id}>{person.name} · {person.role}</NativeSelectOption>
                ))}
              </NativeSelect>
            </label>
            <label>Jenis tugas
              <NativeSelect name="kind">
                <NativeSelectOption value="lapangan">Liputan lapangan</NativeSelectOption>
                <NativeSelectOption value="naskah">Naskah</NativeSelectOption>
                <NativeSelectOption value="produksi">Produksi</NativeSelectOption>
              </NativeSelect>
            </label>
          </div>
          <label>Hasil yang diminta<Textarea name="output" rows={3} required maxLength={5000}/></label>
          <div className="lp-fields">
            <label>Tanggal tenggat<Input type="date" name="due" required/></label>
            <label>Jam tenggat (WIB)<Input type="time" name="time" defaultValue="17:00" required/></label>
          </div>
          {dateCount > 0 && <div className="lp-fields">
            {Array.from({length:dateCount}, (_, index) => (
              <label key={index}>Tanggal kerja {index + 1}<Input type="date" name="allocation"/></label>
            ))}
          </div>}
          <Button type="button" variant="outline" className="lp-add-work-date" onClick={() => setDateCount(count => count + 1)}>
            <Plus aria-hidden="true"/>Tambah tanggal kerja
          </Button>
          <div className="lp-form-actions">
            <Button type="submit" className="lp-primary" disabled={busy}>Simpan penugasan</Button>
            <Button type="button" variant="outline" disabled={busy} onClick={() => setFormId(null)}>Batal</Button>
          </div>
        </SaveForm>
      )}
    </section>
  );
}
