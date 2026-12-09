import {checkedManuscript} from './manuscript.js';
import {changePublication, withPublicationStatus} from './publication.js';

export const members = [
  { id: 'widi', name: 'Widi', role: 'Kepala Divisi' },
  { id: 'nayu', name: 'Nayu', role: 'Jurnalis multiplatform' },
  { id: 'nuha', name: 'Nuha', role: 'Jurnalis multiplatform' },
  { id: 'aski', name: 'Aski', role: 'Jurnalis multiplatform' },
  { id: 'resti', name: 'Resti', role: 'Reporter lapangan' },
  { id: 'gigih', name: 'Gigih', role: 'Reporter lapangan' },
];

const jakartaDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function todayWib(instant = new Date()) {
  const parts = Object.fromEntries(jakartaDate.formatToParts(instant).map(part => [part.type, part.value]));
  return parts.year + '-' + parts.month + '-' + parts.day;
}

export function shiftDay(day, offset) {
  const date = new Date(day + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function visibleTasks(tasks, memberId) {
  if (!members.some(member => member.id === memberId)) return [];
  if (memberId === 'widi') return [...tasks];
  return tasks.filter(task => task.owner === memberId || task.sharedWith.includes(memberId));
}

function dueOrder(a, b) {
  return a.due.localeCompare(b.due) || a.time.localeCompare(b.time) || a.title.localeCompare(b.title);
}

export function priorityTask(tasks, memberId, day = todayWib()) {
  const isHead = memberId === 'widi';
  const eligible = visibleTasks(tasks, memberId).filter(task =>
    task.status !== 'done' && (isHead || (task.owner === memberId && task.status !== 'review')));
  function rank(task) {
    if (isHead) {
      if (task.status === 'review') return 0;
      return task.blocked ? 1 : 2;
    }
    if (task.status === 'revision') return 0;
    if (task.due < day) return 1;
    return task.due === day ? 2 : 3;
  }
  return eligible.sort((a, b) => rank(a) - rank(b) || dueOrder(a, b))[0] ?? null;
}

export function shiftAgendaDate(selectedDate, period, direction, preferredDay) {
  if (period === 'day') return shiftDay(selectedDate, direction);
  if (period === 'week') return shiftDay(selectedDate, direction * 7);
  if (period !== 'month') throw new RangeError('Periode agenda tidak dikenal.');

  const date = new Date(selectedDate + 'T12:00:00Z');
  const desiredDay = preferredDay ?? date.getUTCDate();
  // Day zero of the following month gives the last day of the target month.
  date.setUTCMonth(date.getUTCMonth() + direction + 1, 0);
  date.setUTCDate(Math.min(desiredDay, date.getUTCDate()));
  return date.toISOString().slice(0, 10);
}

export function agendaRange(day, period) {
  if (period === 'day') return [day, day];
  const date = new Date(day + 'T12:00:00Z');
  if (period === 'week') {
    const monday = shiftDay(day, -((date.getUTCDay() + 6) % 7));
    return [monday, shiftDay(monday, 6)];
  }
  if (period === 'month') {
    date.setUTCMonth(date.getUTCMonth() + 1, 0);
    return [day.slice(0, 7) + '-01', date.toISOString().slice(0, 10)];
  }
  return [];
}

export function periodTasks(tasks, day, period) {
  const [start, end] = agendaRange(day, period);
  if (!start) return [];
  const inRange = date => date >= start && date <= end;
  return tasks.filter(task => inRange(task.due) || task.allocations?.some(inRange));
}

export function updateTask(tasks, actorId, taskId, ...fields) {
  const updated = applyTaskEvent(tasks, actorId, taskId, ...fields);
  return updated.map(task => task.id === taskId ? withPublicationStatus(task) : task);
}

export function replayTaskEvents(original, events) {
  // Older demo logs can include a later submission after the last product went live.
  const tasks = events.reduce((current, event) => {
    const text = event.action === 'submit' && !event.text && event.link === undefined
      ? 'Kiriman lama tanpa ringkasan.' : event.text;
    return applyTaskEvent(current, event.actor, event.task, event.action, text, event.manuscript, event.link, event.at ?? null);
  }, original);
  return tasks.map(withPublicationStatus);
}

function applyTaskEvent(tasks, actorId, taskId, action, text = '', manuscript, link = '', at = Date.now()) {
  const task = visibleTasks(tasks, actorId).find(item => item.id === taskId);
  if (!task) throw new Error('Tugas tidak tersedia untuk anggota ini.');
  if (action === 'publication') {
    const changed = changePublication(task, actorId, text, todayWib(), at);
    return tasks.map(item => item.id === task.id ? changed : item);
  }
  const owner = actorId === task.owner;
  const head = actorId === 'widi';
  const note = text.trim();
  if (['progress', 'block', 'revise'].includes(action) && !note) {
    throw new Error('Isi catatan sebelum menyimpan.');
  }
  const editable = task.status === 'active' || task.status === 'revision';
  let changes = {};
  let event;
  switch (action) {
    case 'progress':
      if (owner && editable) event = 'Progres diperbarui.';
      break;
    case 'block':
      if (owner && task.status !== 'done') {
        changes = { blocked: note };
        event = 'Meminta bantuan.';
      }
      break;
    case 'submit':
      if (owner && editable) {
        if (!note) throw new Error('Isi ringkasan hasil sebelum mengirim.');
        const url = link.trim();
        if (url && (!url.toLowerCase().startsWith('https://') || !URL.canParse(url))) throw new Error('Gunakan tautan HTTPS yang lengkap.');
        const newVersion = task.status === 'revision' || task.approvedVersion === task.version || task.acceptedVersion === task.version;
        changes = { status: 'review', version: task.version + Number(newVersion), approvedVersion: null, acceptedVersion: null };
        if (task.kind === 'naskah' && manuscript !== undefined) {
          if (typeof manuscript === 'string') {
            if (!manuscript.trim()) throw new Error('Isi naskah sebelum mengirimnya.');
            changes.manuscript = manuscript.trim();
            changes.manuscriptDoc = null;
          } else {
            const {doc, text} = checkedManuscript(manuscript);
            changes.manuscript = text;
            changes.manuscriptDoc = doc;
          }
        }
        changes.submissions = [...(task.submissions ?? []), {
          version: changes.version, at, author: actorId, summary: note, link: url,
          manuscriptDoc: manuscript === undefined ? task.manuscriptDoc : changes.manuscriptDoc,
          manuscript: changes.manuscript ?? (task.kind === 'naskah' ? task.manuscript : undefined),
        }];
        event = 'Hasil dikirim untuk diperiksa.';
      }
      break;
    case 'approve':
      if (head && !owner && task.status === 'review') {
        changes = task.kind === 'naskah'
          ? { status: 'active', approvedVersion: task.version }
          : { status: 'active', acceptedVersion: task.version };
        event = task.kind === 'naskah' ? 'Naskah versi ' + task.version + ' disetujui.' : 'Hasil kerja diterima.';
      }
      break;
    case 'revise':
      if (head && !owner && task.status === 'review') {
        changes = { status: 'revision' };
        event = 'Meminta revisi.';
      }
      break;
    case 'unblock':
      if ((head || owner) && task.blocked) {
        changes = { blocked: '' };
        event = 'Hambatan teratasi.';
      }
      break;
  }
  if (!event) throw new Error('Tindakan ini tidak tersedia untuk tugas tersebut.');
  if (action === 'approve' || action === 'revise') {
    const history = task.submissions?.length ? task.submissions : [{
      version: task.version, author: task.owner, manuscript: task.manuscript, manuscriptDoc: task.manuscriptDoc,
    }];
    changes.submissions = history.map(entry => entry.version === task.version
      ? { ...entry, review: { decision: action, author: actorId, note, at } } : entry);
  }
  const message = note ? event + ' ' + note : event;
  return tasks.map(item => item.id === task.id
    ? { ...item, ...changes, notes: [...item.notes, { author: actorId, text: message }] }
    : item);
}
