import {createHash} from 'node:crypto';
import {assignTask, decideProposal, submitProposal} from '../src/liputan.js';
import {todayWib, updateTask, visibleTasks} from '../src/model.js';
import {withPublicationStatus} from '../src/publication.js';
import {notificationsFor} from '../src/notifications.js';
import {initializeActivity, recordActivity} from './activity.js';

const noReadMarkers = {getItem: () => null};
const idPattern = /^[a-zA-Z0-9_-]{1,128}$/;
const schema = [
  'CREATE TABLE IF NOT EXISTS editorial_proposals (id TEXT PRIMARY KEY, author TEXT NOT NULL, at INTEGER NOT NULL, body TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS editorial_tasks (id TEXT PRIMARY KEY, proposal TEXT NOT NULL REFERENCES editorial_proposals(id), owner TEXT NOT NULL, body TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS editorial_tasks_proposal ON editorial_tasks(proposal)',
  'CREATE TABLE IF NOT EXISTS editorial_task_receipts (task TEXT NOT NULL REFERENCES editorial_tasks(id), member TEXT NOT NULL, request TEXT NOT NULL, digest TEXT NOT NULL, PRIMARY KEY (task, member, request))',
  'CREATE INDEX IF NOT EXISTS editorial_tasks_owner ON editorial_tasks(owner)',
  'CREATE TABLE IF NOT EXISTS editorial_goals (week TEXT PRIMARY KEY, body TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS editorial_read (member TEXT NOT NULL, notice TEXT NOT NULL, PRIMARY KEY (member, notice))',
].join(';\n');

class Problem extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function invalid(message) { throw new Problem(400, message); }
function forbidden() { throw new Problem(403, 'Anda tidak berwenang melakukan tindakan ini.'); }
function missing() { throw new Problem(404, 'Data tidak tersedia.'); }
function conflict(message) { throw new Problem(409, message); }

function stringField(value, limit, label, required = true) {
  if (value === undefined && !required) return '';
  if (typeof value !== 'string' || value.length > limit || (required && !value.trim())) {
    invalid('Periksa ' + label + '.');
  }
  return value.trim();
}

function identifier(value) {
  if (typeof value !== 'string' || !idPattern.test(value)) invalid('Identitas data tidak valid.');
  return value;
}

function object(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) invalid('Isi permintaan tidak valid.');
  return value;
}

function json(data, status = 200) {
  return Response.json(data, {status, headers: {'Cache-Control':'no-store'}});
}

async function readBody(request) {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    throw new Problem(415, 'Gunakan JSON untuk menyimpan perubahan.');
  }
  const raw = await request.text();
  if (raw.length > 512_000) throw new Problem(413, 'Isi permintaan terlalu besar.');
  try { return object(JSON.parse(raw)); }
  catch { invalid('Isi JSON tidak valid.'); }
}

// Domain validation errors are safe for the editor to see. SQL errors stay on the server.
function applyRule(operation) {
  try { return operation(); }
  catch (error) { throw new Problem(400, error.message); }
}

function assignment(data) {
  const allocations = data.allocations ?? [];
  if (!Array.isArray(allocations) || allocations.length > 366 ||
      allocations.some(day => typeof day !== 'string' || day.length !== 10)) invalid('Periksa tanggal kerja.');
  return {
    id:identifier(data.id), title:stringField(data.title, 200, 'judul tugas'),
    output:stringField(data.output, 5000, 'hasil yang diminta'), owner:identifier(data.owner),
    kind:stringField(data.kind, 20, 'jenis tugas'), due:stringField(data.due, 10, 'tanggal tenggat'),
    time:stringField(data.time, 5, 'jam tenggat'), allocations:[...new Set(allocations)].sort(),
  };
}

function publication(value) {
  const fields = object(value);
  const command = {mode:fields.mode, id:identifier(fields.id), version:fields.version, revision:fields.revision};
  if (!Number.isSafeInteger(command.version) || command.version < 1) invalid('Periksa versi naskah.');
  if (command.mode === 'publish') {
    return {...command, date:stringField(fields.date, 10, 'tanggal tayang'), url:stringField(fields.url, 3000, 'tautan publikasi')};
  }
  if (!['new','edit'].includes(command.mode)) invalid('Tindakan publikasi tidak valid.');
  return {...command, channel:stringField(fields.channel, 30, 'kanal'), format:stringField(fields.format, 100, 'format'),
    title:stringField(fields.title, 200, 'judul produk'), target:stringField(fields.target, 10, 'tanggal target')};
}

function goalData(data) {
  const week = stringField(data.week, 10, 'awal pekan');
  const monday = new Date(week + 'T00:00:00Z');
  if (!/^\d{4}-\d\d-\d\d$/.test(week) || monday.getUTCDay() !== 1 || monday.toISOString().slice(0,10) !== week) {
    invalid('Pekan harus dimulai pada hari Senin.');
  }
  const amount = data.amount;
  if ((typeof amount !== 'number' && (typeof amount !== 'string' || !amount.trim() || amount.length > 32)) ||
      !Number.isFinite(Number(amount)) || Number(amount) < 0) invalid('Periksa jumlah target.');
  return {week, title:stringField(data.title, 200, 'nama target'), amount:Number(amount),
    unit:stringField(data.unit, 100, 'satuan'), note:stringField(data.note, 5000, 'catatan capaian', false)};
}

export function createWorkspace(db, {activeMemberIds}) {
  db.exec(schema);
  // Older releases saved the publication record without closing the parent task.
  db.transaction(() => {
    const candidates = db.query(`SELECT id, body FROM editorial_tasks
      WHERE json_extract(body, '$.status') = 'active'
        AND json_array_length(body, '$.products') > 0`).all();
    const finish = db.query("UPDATE editorial_tasks SET body = json_set(body, '$.status', 'done') WHERE id = ?");
    for (const row of candidates) {
      if (withPublicationStatus(JSON.parse(row.body)).status === 'done') finish.run(row.id);
    }
  }).immediate();
  initializeActivity(db);
  const allProposals = db.query('SELECT body FROM editorial_proposals ORDER BY at DESC, id');
  const allTasks = db.query('SELECT body FROM editorial_tasks ORDER BY rowid');
  const visibleTaskCondition = `(t.owner = ? OR EXISTS (
    SELECT 1 FROM json_each(t.body, '$.sharedWith') WHERE value = ?
  ))`;
  const memberTasks = db.query(`SELECT t.body FROM editorial_tasks t WHERE ${visibleTaskCondition} ORDER BY t.rowid`);
  const memberProposals = db.query(`SELECT p.body FROM editorial_proposals p WHERE p.author = ? OR EXISTS (
    SELECT 1 FROM editorial_tasks t WHERE t.proposal = p.id AND ${visibleTaskCondition}
  ) ORDER BY p.at DESC, p.id`);
  const getProposal = db.query('SELECT body FROM editorial_proposals WHERE id = ?');
  const getTask = db.query('SELECT body FROM editorial_tasks WHERE id = ?');
  const getRead = db.query('SELECT notice FROM editorial_read WHERE member = ?');
  const goals = db.query('SELECT body FROM editorial_goals ORDER BY week');
  const insertProposal = db.query('INSERT INTO editorial_proposals (id, author, at, body) VALUES (?, ?, ?, ?)');
  const updateProposal = db.query('UPDATE editorial_proposals SET body = ? WHERE id = ?');
  const insertTask = db.query('INSERT INTO editorial_tasks (id, proposal, owner, body) VALUES (?, ?, ?, ?)');
  const saveTask = db.query('UPDATE editorial_tasks SET body = ? WHERE id = ?');
  const saveGoal = db.query('INSERT INTO editorial_goals (week, body) VALUES (?, ?) ON CONFLICT(week) DO UPDATE SET body = excluded.body WHERE editorial_goals.body <> excluded.body');
  const readNotice = db.query('INSERT OR IGNORE INTO editorial_read (member, notice) VALUES (?, ?)');

  const getReceipt = db.query('SELECT digest FROM editorial_task_receipts WHERE task = ? AND member = ? AND request = ?');
  const addReceipt = db.query('INSERT INTO editorial_task_receipts (task, member, request, digest) VALUES (?, ?, ?, ?)');

  function loadProposal(id) {
    const record = getProposal.get(id);
    if (!record) missing();
    return JSON.parse(record.body);
  }

  function snapshot(member, memberIds) {
    const lead = member === 'widi';
    const taskRecords = lead ? allTasks.all() : memberTasks.all(member, member);
    const group = new Map();
    const taskRecordsById = new Set();
    for (const record of taskRecords) {
      const task = JSON.parse(record.body);
      taskRecordsById.add(task.id);
      if (!group.has(task.projectId)) group.set(task.projectId, []);
      group.get(task.projectId).push(task);
    }
    const rows = [];
    const records = lead ? allProposals.all() : memberProposals.all(member, member, member);
    for (const record of records) {
      const row = JSON.parse(record.body);
      const tasks = group.get(row.id) ?? [];
      if (lead || row.author === member) {
        rows.push(row.project ? {...row, project:{...row.project, tasks}} : row);
      } else if (row.project && tasks.length) {
        // Assignees need the project context but not the proposal or its decision notes.
        rows.push({id:row.id, title:row.title, author:row.author, at:row.at, status:row.status,
          project:{...row.project, tasks}});
      }
    }
    const readIds = getRead.all(member).map(row => row.notice).filter(id => {
      const taskId = id.slice(0, id.indexOf(':'));
      return taskRecordsById.has(taskId);
    });
    return {rows, goals:lead ? goals.all().map(row => JSON.parse(row.body)) : [], readIds, memberIds};
  }

  function mutate(path, member, memberIds, data) {
    if (path === '/api/proposals') {
      const id = identifier(data.id);
      const title = stringField(data.title, 200, 'judul liputan');
      const reason = stringField(data.reason, 5000, 'alasan usulan');
      const exists = getProposal.get(id);
      if (exists) {
        const prior = JSON.parse(exists.body);
        if (prior.author === member && prior.title === title && prior.reason === reason) return;
        conflict('Identitas usulan telah digunakan.');
      }
      const row = {...submitProposal(member, title, reason), id};
      insertProposal.run(id, member, row.at, JSON.stringify(row));
      recordActivity(db, member, 'propose', title, row.at);
      return;
    }

    const projectRoute = /^\/api\/proposals\/([A-Za-z0-9_-]{1,128})\/(decision|tasks)$/.exec(path);
    if (projectRoute) {
      if (member !== 'widi') forbidden();
      const [,id,operation] = projectRoute;
      const row = loadProposal(id);
      if (operation === 'decision') {
        const note = stringField(data.note, 5000, 'catatan keputusan');
        if (row.status !== 'pending' && (data.status !== row.status || row.note !== note)) conflict('Usulan sudah diputuskan.');
        const changed = applyRule(() => decideProposal(row, member, data.status, note));
        if (changed === row) return;
        updateProposal.run(JSON.stringify(changed), id);
        recordActivity(db, member, changed.status, changed.title, changed.decidedAt);
      } else {
        const fields = assignment(data);
        if (!memberIds.includes(fields.owner)) invalid('Pilih pelaksana dengan keanggotaan aktif.');
        const existing = getTask.get(fields.id);
        if (existing) {
          const prev = JSON.parse(existing.body);
          if (prev.projectId === id && prev.title === fields.title && prev.owner === fields.owner &&
              prev.body === fields.output && prev.due === fields.due && prev.time === fields.time &&
              prev.kind === fields.kind && JSON.stringify(prev.allocations) === JSON.stringify(fields.allocations)) return;
          conflict('Identitas penugasan telah digunakan.');
        }
        const assigned = applyRule(() => assignTask(row, member, fields));
        const added = assigned.project.tasks.at(-1);
        insertTask.run(added.id, id, added.owner, JSON.stringify(added));
        recordActivity(db, member, 'assign', added.title, added.assignedAt);
      }
      return;
    }

    const taskRoute = /^\/api\/tasks\/([A-Za-z0-9_-]{1,128})\/action$/.exec(path);
    if (taskRoute) {
      const record = getTask.get(taskRoute[1]);
      if (!record) missing();
      const task = JSON.parse(record.body);
      if (!visibleTasks([task], member).length) missing();
      const action = data.action;
      if (!['progress','block','submit','revise','approve','unblock','publication'].includes(action)) invalid('Tindakan tugas tidak dikenal.');
      if (['approve','revise','publication'].includes(action) && member !== 'widi') forbidden();
      if (['progress','block','submit'].includes(action) && member !== task.owner) forbidden();
      if (action === 'unblock' && member !== 'widi' && member !== task.owner) forbidden();
      // A lost response can be retried after the original change has committed.
      const requestId = data.requestId === undefined ? null : identifier(data.requestId);
      const digest = requestId && createHash('sha256').update(JSON.stringify([action, data.text, data.manuscript, data.link, data.version, data.status])).digest('hex');
      if (requestId) {
        const receipt = getReceipt.get(task.id, member, requestId);
        if (receipt?.digest === digest) return;
        if (receipt) conflict('Isi percobaan ulang berbeda dari perubahan yang sudah tersimpan.');
      }
      if (task.version !== data.version || task.status !== data.status) conflict('Tugas telah berubah. Periksa kembali sebelum menyimpan.');
      const text = action === 'publication' ? publication(data.text) : stringField(data.text, 5000, 'catatan', false);
      if (action === 'submit' && task.kind === 'naskah' && data.manuscript === undefined && !task.manuscript) invalid('Isi naskah sebelum mengirim.');
      const manuscript = typeof data.manuscript === 'string'
        ? stringField(data.manuscript, 100_000, 'isi naskah') : data.manuscript;
      if (manuscript !== undefined && typeof manuscript !== 'string' && (action !== 'submit' || task.kind !== 'naskah')) invalid('Isi naskah tidak sesuai dengan tugas.');
      const link = stringField(data.link, 3000, 'tautan hasil', false);
      const at = Date.now();
      const [updated] = applyRule(() => updateTask([task], member, task.id, action, text, manuscript, link, at));
      saveTask.run(JSON.stringify(updated), task.id);
      if (requestId) addReceipt.run(task.id, member, requestId, digest);
      if (action === 'publication') {
        const product = updated.products.find(item => item.id === text.id);
        recordActivity(db, member, text.mode, product.title, at);
      } else {
        recordActivity(db, member, action, updated.title, at);
      }
      return;
    }

    if (path === '/api/goals') {
      if (member !== 'widi') forbidden();
      const goal = goalData(data);
      if (saveGoal.run(goal.week, JSON.stringify(goal)).changes) recordActivity(db, member, 'goal', goal.title, Date.now());
      return;
    }
    if (path === '/api/notifications/read') {
      const id = stringField(data.id, 300, 'pemberitahuan');
      const record = getTask.get(id.split(':')[0]);
      if (!record || !notificationsFor([JSON.parse(record.body)], member, todayWib(), noReadMarkers).some(item => item.id === id)) missing();
      readNotice.run(member, id);
      return;
    }
    missing();
  }

  function requireActive(member) {
    const ids = activeMemberIds();
    if (!ids.includes(member)) forbidden();
    return ids;
  }

  const write = db.transaction((path, member, data) => mutate(path, member, requireActive(member), data));
  const read = db.transaction(member => snapshot(member, requireActive(member)));
  return async function handle(request, path, member) {
    try {
      if (!member) throw new Problem(401, 'Masuk untuk membuka ruang kerja tim.');
      const data = request.method === 'POST' ? await readBody(request) : null;
      if (request.method === 'GET' && path === '/api/workspace') return json(read(member));
      if (request.method !== 'POST') missing();
      write.immediate(path, member, data);
      return json({ok:true});
    } catch (error) {
      if (!(error instanceof Problem)) throw error;
      return json({error:error.message}, error.status);
    }
  };
}
