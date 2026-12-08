import {SaveForm} from './components/ui/save-form';
import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowLeft, LogOut, ShieldOff} from 'lucide-react';
import {Button} from './components/ui/button';
import {ActionNotice} from './components/ui/action-notice';
import {ConfirmationDialog} from './components/ui/confirmation-dialog';
import {NativeSelect, NativeSelectOption} from './components/ui/native-select';
import {Brand, OfficeSignature} from './App.jsx';

const statuses = {pending:'Menunggu peran', active:'Aktif', disabled:'Akses dinonaktifkan'};

function DashboardAdminRow({account, members}) {
  const member = members.find(person => person.id === account.memberId);
  return <li className="team-access-row">
    <div className="team-account-id"><strong>{account.email}</strong>
      <span>Aktif{member && ` · Profil ${member.name}`}</span></div>
    <div className="team-slot-form team-fixed-role">
      <label>Peran dashboard
        <NativeSelect value="admin" disabled>
          <NativeSelectOption value="admin">Admin · Pengelola dashboard</NativeSelectOption>
        </NativeSelect>
      </label>
    </div>
  </li>;
}

function AccountRow({account, members, occupied, save}) {
  const [slot, setSlot] = useState(account.memberId ?? '');
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const locked = useRef(false);
  const disableTrigger = useRef(null);
  const accountLabel = useRef(null);

  useEffect(() => {
    setSlot(account.memberId ?? '');
    setConfirming(false);
  }, [account.memberId, account.status]);

  function closeConfirmation() {
    if (locked.current) return;
    setConfirming(false);
  }

  function returnFocus() {
    return disableTrigger.current ?? accountLabel.current;
  }

  async function update(memberId) {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    try { await save(account.id, memberId); setConfirming(false); }
    finally {locked.current = false; setBusy(false);}
  }

  return <li className="team-access-row">
    <div className="team-account-id"><strong ref={accountLabel} tabIndex={-1}>{account.email}</strong>
      <span>{statuses[account.status]}{account.isAdmin && ' · Pengelola akses'}</span></div>
    <SaveForm className="team-slot-form" onSubmit={event => {event.preventDefault(); if (slot) return update(slot);}}>
      <label>Anggota dan jabatan
        <NativeSelect value={slot} disabled={busy} onChange={event => {setSlot(event.target.value); setConfirming(false);}}>
          <NativeSelectOption value="">Pilih anggota</NativeSelectOption>
          {members.map(person => <NativeSelectOption key={person.id} value={person.id}
            disabled={occupied.has(person.id) && account.memberId !== person.id}>{person.name} · {person.role}</NativeSelectOption>)}
        </NativeSelect>
      </label>
      <Button type="submit" disabled={busy || !slot || slot === account.memberId}>Simpan peran</Button>
    </SaveForm>
    {account.status !== 'disabled' && <div className="team-disable">
      <Button ref={disableTrigger} type="button" variant="link" aria-haspopup="dialog" disabled={busy}
        onClick={() => {setConfirming(true);}}>Nonaktifkan akses redaksi</Button>
    </div>}
    <ConfirmationDialog open={confirming && account.status !== 'disabled'} onClose={closeConfirmation}
      icon={ShieldOff} title="Nonaktifkan akses redaksi?" description={`Akun ${account.email} tidak dapat membuka pekerjaan redaksi sampai Anda mengaktifkan kembali aksesnya.`}
      busy={busy} returnFocus={returnFocus}>
      <SaveForm className="rr-confirm-form" onSubmit={event => {event.preventDefault(); return update(null);}}>
        <div className="rr-confirm-actions">
          <Button type="button" variant="outline" data-confirm-cancel disabled={busy} onClick={closeConfirmation}>Batal</Button>
          <Button type="submit" className="rr-confirm-danger" disabled={busy}>Ya, nonaktifkan</Button>
        </div>
      </SaveForm>
    </ConfirmationDialog>
  </li>;
}

export function TeamAccessPanel({api, resetSession, onChanged, accountEmail}) {
  const panel = useRef(null);
  const Heading = accountEmail ? 'h1' : 'h2';
  useEffect(() => {
    if (!accountEmail && window.location.hash === '#akses-tim') panel.current?.scrollIntoView();
  }, [accountEmail]);
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const revision = useRef(0);
  const refresh = useCallback(async () => {
    const gen = ++revision.current;
    try {
      const result = await api('admin/accounts');
      if (gen === revision.current) {setList(result); setError('');}
    } catch (cause) {
      if (gen !== revision.current) return;
      if ([401,403].includes(cause.status)) resetSession();
      else setError(cause.message || 'Daftar akun belum dapat dimuat.');
    }
  }, [api, resetSession]);
  useEffect(() => {
    refresh();
    const timer = setInterval(() => {if (!document.hidden) refresh();}, 5000);
    window.addEventListener('focus', refresh);
    return () => {revision.current++; clearInterval(timer); window.removeEventListener('focus', refresh);};
  }, [refresh]);
  async function save(id, memberId) {
    setNotice('');
    await api('admin/accounts', {id, memberId});
    setNotice(memberId ? 'Peran redaksi tersimpan.' : 'Akses redaksi dinonaktifkan.');
    await refresh();
    await onChanged();
  }
  const accounts = list?.accounts ?? [];
  const occupied = new Set(accounts.filter(item => item.status === 'active').map(item => item.memberId));
  return <section ref={panel} id="akses-tim" className="team-admin-card" aria-labelledby="access-title">
      <header>{accountEmail && <p>{accountEmail}</p>}<Heading id="access-title">Kelola akses tim</Heading>
        <p>Pilih profil untuk memberi akun akses ke tugas dan riwayat milik anggota tersebut.</p></header>
      {error && <p role="alert" className="team-signin-error">{error}</p>}
      <ActionNotice message={notice} setMessage={setNotice}/>
      {!list ? <p role="status">Memuat daftar akun…</p> : accounts.length === 0 ? <p>Belum ada akun yang masuk.</p> :
        <ul className="team-account-list">{accounts.map(item => item.isDashboardAdmin
          ? <DashboardAdminRow key={item.id} account={item} members={list.members}/>
          : <AccountRow key={item.id} account={item} members={list.members} occupied={occupied} save={save}/>)}</ul>}
    </section>;
}

export default function AccessAdmin({account, member, api, onBack, logout, resetSession, onChanged}) {
  const [error, setError] = useState('');
  return <main className="team-admin">
    <header className="team-admin-bar"><Brand/>
      <div>{member && <Button type="button" variant="outline" onClick={onBack}><ArrowLeft size={16}/>Beranda</Button>}
        <Button type="button" variant="outline" onClick={() => logout().catch(cause => setError(cause.message))}><LogOut size={16}/>Keluar</Button></div>
    </header>
    {error && <p role="alert" className="team-signin-error">{error}</p>}
    <TeamAccessPanel api={api} resetSession={resetSession} onChanged={onChanged} accountEmail={account.email}/>
    <OfficeSignature/>
  </main>;
}
