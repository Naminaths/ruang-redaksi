import {SaveForm} from './components/ui/save-form';
import {useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {animate} from 'motion/mini';
import {usePrefersReducedMotion} from './lib/usePrefersReducedMotion';
import {Bell, Check, X} from 'lucide-react';
import {isNotificationStorageKey, markNotificationRead, notificationsFor} from './notifications.js';
import {Button} from './components/ui/button';
import {Badge} from './components/ui/badge';
import './notifications.css';

const eventTime = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta',
});

export default function NotificationBell({tasks, memberId, day, onOpen, team}) {
  const dialog = useRef(null);
  const dialogId = useId();
  const [phase, setPhase] = useState('closed');
  const reduceMotion = usePrefersReducedMotion();
  const [error, setError] = useState('');
  const [, refresh] = useState(0);
  const demo = !team;
  const items = demo ? notificationsFor(tasks, memberId, day) : notificationsFor(tasks, memberId, day, null, new Set(team.readIds));
  const unread = items.filter(item => !item.read).length;

  useEffect(() => {
    if (!demo) return;
    function refreshReadState() { refresh(value => value + 1); }
    function onStorage(event) {
      if (event.key === null || isNotificationStorageKey(event.key)) refreshReadState();
    }
    window.addEventListener('storage', onStorage);
    window.addEventListener('redaksi-notifications-read', refreshReadState);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('redaksi-notifications-read', refreshReadState);
    };
  }, [demo]);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (phase === 'closed') return;
    const closing = phase === 'closing';
    if (!panel.open && !closing) {
      panel.showModal();
      panel.scrollTop = 0;
    }
    const finish = () => {
      if (closing) {
        panel.close();
        setPhase('closed');
      }
    };
    if (reduceMotion) { finish(); return; }
    const offset = getComputedStyle(panel).getPropertyValue('--notice-offset').trim();
    const shifted = 'translateY(' + offset + ')';
    const animation = animate(panel, closing
      ? {opacity: 0, transform: shifted}
      : {opacity: [0, 1], transform: [shifted, 'none']}, {
      duration: closing ? 0.14 : 0.18, ease: [0.22, 0.68, 0.25, 1], onComplete: finish
    });
    return () => animation.cancel();
  }, [phase, reduceMotion]);

  async function markRead(item) {
    if (!item.read) {
      if (team) await team.save('notifications/read', {id:item.id});
      else markNotificationRead(memberId, item.id);
    }
    setError('');
  }

  async function openTask(item) {
    try {
      if (await onOpen(item.taskId) === false) throw Error('Tugas ini sudah tidak dapat diakses.');
      setPhase('closing');
    } catch (failure) {
      setError(failure.message || 'Tugas belum dapat dibuka.');
    }
  }

  return <>
    <Button type="button" variant="ghost" size="icon" className="icon-button rr-bell" aria-haspopup="dialog" aria-expanded={phase === 'open'}
      aria-controls={dialogId} aria-label={unread ? 'Notifikasi, ' + unread + ' belum dibaca' : 'Notifikasi'}
      onClick={() => {setError(''); setPhase('open');}}>
      <Bell className="size-5" size={20} aria-hidden="true"/>
      {unread > 0 && <Badge aria-hidden="true" className="rr-bell-count">{unread > 99 ? '99+' : unread}</Badge>}
    </Button>
    <dialog ref={dialog} id={dialogId} className="shell-dialog rr-notifications" aria-labelledby={dialogId + '-title'}
      data-phase={phase} onCancel={event => {event.preventDefault(); setPhase('closing');}}>
      <header className="shell-dialog-heading">
        <div><h2 id={dialogId + '-title'}>Notifikasi</h2>
          <p role="status">{unread} belum dibaca</p></div>
        <Button variant="ghost" size="icon" className="icon-button" type="button" aria-label="Tutup notifikasi" onClick={() => setPhase('closing')}><X className="size-5" size={20}/></Button>
      </header>
      {error && <p role="alert" className="rr-notice-error">{error}</p>}
      {items.length === 0 ? <p className="rr-inbox-empty">Belum ada notifikasi.</p> :
        <ul className="rr-notice-list">{items.map(item => <li key={item.id} data-unread={!item.read}>
          <div className="rr-notice-meta">
            <span className="rr-notice-type">{item.title}</span>
            <span className="rr-read-state">{item.read ? <Check size={14} aria-hidden="true"/> : <i aria-hidden="true"/>}
              {item.read ? 'Sudah dibaca' : 'Belum dibaca'}</span>
          </div>
          <strong>{item.taskTitle}</strong>
          <div className="rr-notice-time">
            {item.at != null && <time dateTime={new Date(item.at).toISOString()}>{eventTime.format(item.at)} WIB</time>}
          </div>
          {item.body && <p>{item.body}</p>}
          <SaveForm className="rr-notice-actions" onSubmit={async event => {
            const openTaskAfterSave = event.nativeEvent.submitter?.value === 'open';
            if (!openTaskAfterSave && document.activeElement === event.nativeEvent.submitter) {
              event.currentTarget.querySelector('[value="open"]').focus();
            }
            await markRead(item);
            if (openTaskAfterSave) await openTask(item);
          }}>
            <Button type="submit" value="open" variant="link" size="sm" aria-label={'Buka tugas ' + item.taskTitle}>Buka tugas</Button>
            {!item.read && <Button type="submit" value="read" variant="link" size="sm">Tandai dibaca</Button>}
          </SaveForm>
        </li>)}</ul>}
    </dialog>
  </>;
}
