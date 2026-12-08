import {SaveForm} from './components/ui/save-form';
import {useRef, useState} from 'react';
import {Button} from './components/ui/button';
import {SmoothTabList, SmoothTabPanel, useSmoothTabs} from './components/ui/smooth-tabs.jsx';
import {ActionNotice} from './components/ui/action-notice';
import {ConfirmationDialog} from './components/ui/confirmation-dialog';
import {Input} from './components/ui/input';
import {Textarea} from './components/ui/textarea';
import {FileText, FolderOpen, Plus} from 'lucide-react';
import {members} from './model.js';
import {decideProposal, saveProposal, submitProposal} from './liputan.js';
import ProjectAssignments from './ProjectAssignments.jsx';
import './liputan.css';

const tabOrder = ['usulan', 'proyek'];
const labels = {pending:'Menunggu keputusan', approved:'Disetujui', rejected:'Ditolak'};
const name = id => members.find(person => person.id === id)?.name;
const date = new Intl.DateTimeFormat('id-ID', {day:'numeric', month:'short', year:'numeric', timeZone:'Asia/Jakarta'});

export default function Liputan({member, rows, onOpen, team}) {
  const [tab, setTab] = useState('usulan');
  const tabs = useSmoothTabs(tab, tabOrder);
  const proposalTitle = useRef(null);
  const [form, setForm] = useState(false);
  const [review, setReview] = useState(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const proposalId = useRef(null);
  const reviewTrigger = useRef(null);
  const listHeading = useRef(null);
  const isLead = member.id === 'widi';
  const mine = (rows || []).filter(row => isLead || row.author === member.id);
  const projects = (rows || []).filter(row => row.project && (
    isLead || row.author === member.id || row.project.tasks?.some(task => task.owner === member.id || task.sharedWith?.includes(member.id))
  ));
  const reviewRow = review && mine.find(row => row.id === review.id);
  const reviewOpen = Boolean(isLead && reviewRow?.status === 'pending');
  const showProjects = tab === 'proyek';
  const list = showProjects ? projects : mine;
  const listTitle = showProjects ? 'Proyek liputan' : isLead ? 'Usulan tim' : 'Usulan saya';
  const emptyMessage = showProjects
    ? isLead ? 'Proyek muncul setelah usulan disetujui.' : 'Proyek muncul saat usulan Anda disetujui atau Anda mendapat tugas.'
    : 'Belum ada usulan liputan.';

  function closeReview() {
    if (lock.current) return;
    setReview(null);
  }

  function reviewReturnFocus() {
    return reviewTrigger.current?.isConnected ? reviewTrigger.current : listHeading.current;
  }

  async function save(event, row) {
    event.preventDefault();
    if (lock.current || (row && !reviewOpen)) return;
    const data = new FormData(event.currentTarget);

    lock.current = true;
    setBusy(true);
    setMessage('');
    try {
      if (row) {
        const status = event.nativeEvent.submitter?.value;
        if (!['approved', 'rejected'].includes(status)) throw Error('Pilih Setujui atau Tolak untuk menyimpan keputusan.');
        const note = data.get('note');
        if (team) await team.save('proposals/' + encodeURIComponent(row.id) + '/decision', {status, note});
        else await saveProposal(row.id, current => decideProposal(current, member.id, status, note));
        setReview(null);
        setMessage(status === 'approved' ? 'Usulan disetujui dan proyek liputan terbentuk.' : 'Usulan ditolak. Catatan tersimpan untuk pengusul.');
      } else {
        const title = data.get('title');
        const reason = data.get('reason');
        if (team) {
          proposalId.current ??= crypto.randomUUID();
          await team.save('proposals', {id:proposalId.current, title, reason});
        } else {
          const proposal = submitProposal(member.id, title, reason);
          await saveProposal(proposal.id, () => proposal);
        }
        proposalId.current = null;
        setForm(false);
        setMessage('Usulan terkirim untuk diperiksa Widi.');
      }
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="liputan">
      <div className="lp-tools">
        <SmoothTabList tabs={tabs} options={[
          {value:'usulan', label:'Usulan', count:mine.length},
          {value:'proyek', label:'Proyek', count:projects.length},
        ]} onChange={value => {setTab(value); setMessage('');}} label="Tampilan liputan"
          className="period-picker lp-tabs" countClassName="lp-tab-count"/>
        <Button type="button" className="lp-primary lp-propose" aria-expanded={!showProjects && form}
          onClick={() => {
            setTab('usulan'); setForm(true); setMessage('');
            requestAnimationFrame(() => proposalTitle.current?.focus());
          }}>
          <Plus aria-hidden="true"/>Ajukan liputan
        </Button>
      </div>

      <ActionNotice message={message} setMessage={setMessage}/>

      <SmoothTabPanel tabs={tabs} persistent>
        {form && (
          <SaveForm hidden={showProjects} className="lp-panel lp-form lp-proposal-form" aria-labelledby="lp-form-title" onSubmit={event => save(event)}>
            <h2 id="lp-form-title">Usulan baru</h2>
            <label>Judul liputan<Input ref={proposalTitle} name="title" required maxLength={200}/></label>
            <label>Alasan usulan<Textarea name="reason" required maxLength={5000} rows={3}/></label>
            <div className="lp-form-actions">
              <Button type="submit" className="lp-primary" disabled={busy}>Kirim usulan</Button>
              <Button type="button" variant="outline" disabled={busy} onClick={() => { setForm(false); proposalId.current = null; }}>Batal</Button>
            </div>
          </SaveForm>
        )}

        <section className="lp-panel lp-list" aria-labelledby="lp-list-title" aria-busy={rows === null}>
          <h2 id="lp-list-title" ref={listHeading} tabIndex={-1}>{listTitle}</h2>
          {rows === null ? <p className="lp-empty" role="status">Memuat liputan…</p> : list.length === 0 ? (
            <div className="lp-empty">
              {showProjects ? <FolderOpen aria-hidden="true"/> : <FileText aria-hidden="true"/>}
              <p>{emptyMessage}</p>
            </div>
          ) : list.map(row => {
            const canReview = !showProjects && isLead && row.status === 'pending';

            return (
              <article key={row.id} className="lp-row">
                <div className="lp-row-heading">
                  <div>
                    <h3>{row.title}</h3>
                    <p className="lp-meta">{name(row.author)} <span aria-hidden="true">·</span> <time dateTime={new Date(row.at).toISOString()}>{date.format(row.at)}</time></p>
                  </div>
                  {!showProjects && <div className="lp-row-actions">
                    <span className="lp-status" data-status={row.status}>{labels[row.status]}</span>
                    {canReview && <Button type="button" variant="outline" aria-haspopup="dialog" onClick={event => {
                      reviewTrigger.current = event.currentTarget;
                      setReview(row); setMessage('');
                    }}>
                      Tinjau usulan
                    </Button>}
                  </div>}
                </div>
                <p className="lp-reason">{row.reason}</p>

                {row.project && (showProjects || isLead) && <div hidden={!showProjects}>
                  <ProjectAssignments setMessage={setMessage} team={team} row={row} member={member} onOpen={onOpen}/>
                </div>}
                {!showProjects && row.status !== 'pending' && (
                  <div className="lp-note">
                    <strong>Catatan {name(row.reviewer)} <span aria-hidden="true">·</span> <time dateTime={new Date(row.decidedAt).toISOString()}>{date.format(row.decidedAt)}</time></strong>
                    <p>{row.note}</p>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      </SmoothTabPanel>

      <ConfirmationDialog open={reviewOpen} onClose={closeReview} busy={busy}
        title="Tinjau usulan liputan" description={review ? review.title : ''} returnFocus={reviewReturnFocus}>
        <SaveForm key={review?.id} className="rr-confirm-form" onSubmit={event => save(event, review)}>
          <label>Catatan keputusan<Textarea name="note" required rows={3} maxLength={5000} data-confirm-initial/></label>
          <div className="rr-confirm-actions">
            <Button type="button" variant="ghost" data-confirm-cancel disabled={busy} onClick={closeReview}>Batal</Button>
            <Button type="submit" value="approved" disabled={busy}>Setujui</Button>
            <Button type="submit" variant="outline" className="rr-confirm-danger" value="rejected" disabled={busy}>Tolak</Button>
          </div>
        </SaveForm>
      </ConfirmationDialog>
    </div>
  );
}
