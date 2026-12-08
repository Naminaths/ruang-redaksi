import {members} from '../src/model.js';

const memberIds = new Set(members.map(member => member.id));
const actions = {
  propose: 'mengajukan liputan', approved: 'menyetujui usulan', rejected: 'menolak usulan',
  assign: 'memberikan tugas', progress: 'memperbarui progres', block: 'melaporkan hambatan',
  unblock: 'menyelesaikan hambatan', submit: 'mengirim hasil', revise: 'meminta revisi',
  approve: 'menyetujui hasil', new: 'menjadwalkan produk', edit: 'mengubah jadwal produk',
  publish: 'mencatat produk tayang', goal: 'memperbarui target pekanan',
};

export function initializeActivity(db) {
  db.transaction(() => {
    if (db.query("SELECT 1 FROM sqlite_master WHERE type='table' AND name='editorial_activity'").get()) return;
    db.exec(`CREATE TABLE editorial_activity (
        id INTEGER PRIMARY KEY, actor TEXT NOT NULL, action TEXT NOT NULL, title TEXT NOT NULL, at INTEGER NOT NULL
      );
      CREATE INDEX editorial_activity_time ON editorial_activity(at DESC, id DESC);
      CREATE INDEX editorial_activity_actor_time ON editorial_activity(actor, at DESC, id DESC);`);

    // Older progress notes and schedule changes carry no timestamp. Only import dated actions.
    const restore = (actor, action, title, at) => {
      if (memberIds.has(actor) && actions[action] && title && Number.isSafeInteger(at) && at > 0) {
        recordActivity(db, actor, action, title, at);
      }
    };
    for (const record of db.query('SELECT body FROM editorial_proposals ORDER BY rowid').iterate()) {
      const row = JSON.parse(record.body);
      restore(row.author, 'propose', row.title, row.at);
      if (row.status === 'approved' || row.status === 'rejected') restore(row.reviewer, row.status, row.title, row.decidedAt);
    }
    for (const record of db.query('SELECT body FROM editorial_tasks ORDER BY rowid').iterate()) {
      const task = JSON.parse(record.body);
      restore('widi', 'assign', task.title, task.assignedAt);
      for (const submission of task.submissions ?? []) {
        restore(submission.author, 'submit', task.title, submission.at);
        const review = submission.review;
        if (review?.decision === 'approve' || review?.decision === 'revise') {
          restore(review.author, review.decision, task.title, review.at);
        }
      }
      for (const product of task.products ?? []) {
        restore('widi', 'publish', product.title, product.published?.at);
      }
    }
  }).immediate();
}

export function recordActivity(db, actor, action, title, at) {
  db.query('INSERT INTO editorial_activity(actor,action,title,at) VALUES (?,?,?,?)').run(actor, action, title, at);
}

export function createActivityReader(db) {
  const fields = 'SELECT CAST(e.id AS TEXT) AS id, e.actor, e.action, e.title, e.at FROM editorial_activity e';
  const latest = ' ORDER BY e.at DESC, e.id DESC LIMIT 30';
  const all = db.query(fields + latest);
  const byActor = db.query(fields + ' WHERE e.actor = ?' + latest);
  const totals = db.query(`SELECT
    (SELECT count(*) FROM editorial_proposals WHERE json_extract(body,'$.status') = 'pending') AS pendingProposals,
    (SELECT count(*) FROM editorial_tasks WHERE json_extract(body,'$.status') <> 'done') AS openTasks,
    (SELECT count(*) FROM editorial_tasks t, json_each(t.body,'$.products') p
      WHERE json_type(p.value,'$.published') = 'object') AS publishedProducts`);
  const changes = db.query('SELECT total_changes() AS local, data_version AS external FROM pragma_data_version');
  let stamp, summary;
  return db.transaction(actor => {
    // Avoid scanning large task bodies on idle polls. SQLite tracks both this connection and other writers.
    const next = changes.get();
    if (!stamp || next.local !== stamp.local || next.external !== stamp.external) {
      summary = totals.get();
      stamp = next;
    }
    const rows = actor ? byActor.all(actor) : all.all();
    return {summary, events: rows.map(row => ({...row, action: actions[row.action]}))};
  });
}
