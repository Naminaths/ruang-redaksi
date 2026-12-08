import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import {Button} from './components/ui/button';
import {isReporterAssignment, syncDeadline, googleEventLink, calendarEvent, deadlineIcs, loadGoogle, authorizeCalendar} from './reporterCalendar.js';

const clientId = import.meta.env.VITE_GOOGLE_CALENDAR_CLIENT_ID;
let connection = null;
const listeners = new Set();
function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function notify() { for (const fn of listeners) fn(); }
function setConnection(value) { connection = value; notify(); }
function useConnection() {return useSyncExternalStore(subscribe,()=>connection);}
function keyFor(task) {return JSON.stringify([task.id,task.title,task.due,task.time]);}

export function useReporterCalendarSync(tasks, memberId) {
  const session = useConnection();
  useEffect(() => () => {
    if (connection?.memberId === memberId) setConnection(null);
  },[memberId]);
  useEffect(() => {
    if (!session || session.memberId !== memberId) return;
    const timer = setTimeout(() => {if (connection === session) setConnection(null);},Math.max(0,session.expires-Date.now()));
    return () => clearTimeout(timer);
  },[session,memberId]);
  useEffect(() => {
    if (!session || session !== connection || session.memberId !== memberId || session.expires <= Date.now()) return;
    for (const task of tasks) {
      if (!isReporterAssignment(task,memberId) || task.status === 'done' ||
          Date.parse(calendarEvent(task).start.dateTime) <= Date.now()) continue;
      const key = keyFor(task);
      if (session.states.has(key)) continue;
      session.states.set(key,{message:'Menyimpan tenggat…'});
      syncDeadline(task,memberId,session.token).then(() => {
        session.states.set(key,{message:'Tenggat tersimpan di Google Kalender.'});
      }).catch(error => {
        session.states.set(key,{message:error.message || 'Tenggat belum tersimpan.',error:true});
        if (error.status===401 && connection===session) setConnection(null);
      }).finally(notify);
    }
  },[tasks,memberId,session]);
}

export default function ReporterCalendar({task,memberId}) {
  const eligible = isReporterAssignment(task,memberId);
  const [ready,setReady] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [attempt,setAttempt] = useState(0);
  const mounted = useRef(false);
  const session = useConnection();
  const active = session && session.memberId === memberId;
  const state = useSyncExternalStore(subscribe,()=>active ? session.states.get(keyFor(task)) : undefined);
  const upcoming = eligible && task.status !== 'done' && Date.parse(calendarEvent(task).start.dateTime) > Date.now();
  useEffect(() => {
    mounted.current=true;
    let current=true;
    if (upcoming && clientId) loadGoogle().then(()=>{if(current)setReady(true);}).catch(err=>{if(current)setError(err.message);});
    return () => {current=false;mounted.current=false;};
  },[upcoming,attempt]);
  if (!eligible || (!upcoming && !active)) return null;
  async function connect() {
    setBusy(true); setError('');
    try {
      const auth = await authorizeCalendar(clientId);
      if (mounted.current) setConnection({...auth,memberId,states:new Map()});
    } catch(err) {if(mounted.current)setError(err.message);}
    finally {if(mounted.current)setBusy(false);}
  }
  function download() {
    const url = URL.createObjectURL(new Blob([deadlineIcs(task)],{type:'text/calendar;charset=utf-8'}));
    const link = document.createElement('a'); link.href=url; link.download='tenggat-'+task.id+'.ics';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <section className="rd-detail-section"><h3>Pengingat Google Kalender</h3>
    {active ? <>
      <p>Sinkronisasi aktif untuk penugasan Anda selama profil ini terbuka dan izin Google berlaku.</p>
      {state && <p role="status">{state.message}</p>}
      {state?.error && <Button variant="outline" className="min-h-11" onClick={()=>{
        const states=new Map(session.states); states.delete(keyFor(task));setConnection({...session,states});
      }}>Coba simpan lagi</Button>}
      <Button variant="outline" className="min-h-11" onClick={()=>setConnection(null)}>Hentikan sinkronisasi</Button>
    </> : clientId ? <>
      <p>Hubungkan akun Google Anda untuk menyimpan semua tenggat penugasan reporter yang akan datang. Google Kalender mengingatkan 24 jam, 12 jam, dan 1 jam sebelumnya.</p>
      <Button className="min-h-11 h-auto whitespace-normal" disabled={!ready || busy} onClick={connect}>{busy?'Menghubungkan…':'Hubungkan dan sinkronkan penugasan saya'}</Button>
      {!ready && error && <Button variant="outline" className="min-h-11" onClick={()=>{setError('');setAttempt(attempt+1);}}>Muat ulang layanan Google</Button>}
    </> : <>
      <p>Di Google Kalender, pilih kalender Anda, tambahkan pengingat 24 jam, 12 jam, dan 1 jam sebelum tenggat, lalu simpan acara.</p>
      <Button asChild variant="outline" className="min-h-11"><a href={googleEventLink(task)} target="_blank" rel="noreferrer">Tambahkan ke Google Kalender</a></Button>
    </>}
    {error && <p role="alert">{error}</p>}
    {upcoming && <Button variant="outline" className="min-h-11" onClick={download}>Unduh acara (.ics)</Button>}
  </section>;
}
