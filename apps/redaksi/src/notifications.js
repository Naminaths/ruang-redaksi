import {members, visibleTasks} from './model.js';

const prefix = 'ruang-redaksi:notifikasi-dibaca:';

export function isNotificationStorageKey(key) {
  return key === null || (typeof key === 'string' && key.startsWith(prefix));
}

export function markNotificationRead(memberId, id, storage = window.localStorage) {
  storage.setItem(prefix + memberId + ':' + id, '1');
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('redaksi-notifications-read'));
}

export function notificationsFor(tasks, memberId, today, storage = window.localStorage, readIds) {
  const notices = [];
  for (const task of visibleTasks(tasks, memberId)) {
    const owner = members.find(member => member.id === task.owner)?.name ?? task.owner;
    const taskKey = task.projectId ? task.id : today + ':' + task.id;
    const add = (key, title, body, at) => {
      const id = taskKey + ':' + key;
      notices.push({id, taskId: task.id, taskTitle: task.title, title, body, at: at ?? null,
        read: readIds ? readIds.has(id) : storage.getItem(prefix + memberId + ':' + id) === '1'});
    };

    if (memberId === task.owner) {
      add('assign', 'Penugasan baru', 'Tenggat ' + task.due + ', ' + task.time + ' WIB.', task.assignedAt);
    }
    const history = task.submissions ?? [];
    const initial = task.initialReview;
    if (initial?.status === 'revision' && memberId === task.owner) {
      add('revise:' + initial.version, 'Revisi diminta', initial.note, null);
    }
    if (initial?.status === 'review' && memberId === 'widi' && !history.some(s => s.version === initial.version)) {
      add('submit:' + initial.version, 'Kiriman hasil', owner + ' mengirim versi ' + initial.version + '.', null);
    }
    for (const submission of history) {
      if (memberId === 'widi') {
        add('submit:' + submission.version, 'Kiriman hasil', owner + ' mengirim versi ' + submission.version + '.', submission.at);
      }
      const review = submission.review;
      if (memberId === task.owner && review) {
        const revised = review.decision === 'revise';
        add(review.decision + ':' + submission.version, revised ? 'Revisi diminta' : 'Hasil disetujui',
          review.note || 'Widi menyetujui versi ' + submission.version + '.', review.at);
      }
    }
    for (const product of task.products ?? []) {
      if (product.published) add('publish:' + product.id, 'Produk terbit',
        product.title + ' · ' + product.channel + ' · ' + product.published.date, product.published.at);
    }
  }
  return notices.reverse().sort((a,b) => (b.at ?? 0) - (a.at ?? 0));
}
