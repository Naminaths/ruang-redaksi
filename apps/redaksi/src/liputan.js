import {withPublicationStatus} from './publication.js';
import {members} from './model.js';

export function submitProposal(actor, title, reason) {
  if (!members.some(person => person.id === actor)) throw Error('Anggota tidak dikenal.');
  if (!title.trim() || !reason.trim()) throw Error('Isi judul dan alasan usulan.');
  return {id: crypto.randomUUID(), author: actor, title: title.trim(), reason: reason.trim(), at: Date.now(), status: 'pending'};
}

export function decideProposal(row, actor, status, note) {
  if (actor !== 'widi') throw Error('Keputusan hanya dapat diberikan oleh Widi.');
  if (!row || !['approved','rejected'].includes(status) || !note.trim()) throw Error('Pilih keputusan dan tulis catatan.');
  if (row.status !== 'pending') {
    if (row.status === status && row.note === note.trim()) return row;
    throw Error('Usulan ini sudah diputuskan.');
  }
  return {...row, status, note: note.trim(), reviewer: actor, decidedAt: Date.now(),
    project: status === 'approved' ? {id: row.id, proposalId: row.id, title: row.title} : null};
}

let connection;
function database() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('ruang-redaksi-liputan', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('usulan', {keyPath:'id'});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {connection = null; reject(request.error);};
  });
  return connection;
}

function restoreProposal(row) {
  if (!row?.project?.tasks) return row;
  return {...row, project:{...row.project, tasks:row.project.tasks.map(withPublicationStatus)}};
}

export async function readProposals() {
  const db = await database();
  return new Promise((resolve,reject) => {
    const query = db.transaction('usulan').objectStore('usulan').getAll();
    query.onsuccess = () => resolve(query.result.map(restoreProposal).sort((a,b) => b.at-a.at));
    query.onerror = () => reject(query.error);
  });
}

export async function saveProposal(id, change) {
  const db = await database();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('usulan','readwrite');
    const store = tx.objectStore('usulan');
    const query = store.get(id);
    let failure;
    query.onsuccess = () => {
      try { store.put(change(restoreProposal(query.result))); }
      catch (error) {failure=error;tx.abort();}
    };
    tx.oncomplete = resolve;
    tx.onabort = () => reject(failure || tx.error || Error('Penyimpanan dibatalkan.'));
  });
  window.dispatchEvent(new Event('liputan-changed'));
  if (typeof BroadcastChannel === 'function') {
    const channel = new BroadcastChannel('ruang-redaksi-usulan');
    channel.postMessage('ubah'); channel.close();
  }
}

export function assignTask(row, actor, fields) {
  if (actor !== 'widi' || row?.status !== 'approved' || !row.project) throw Error('Penugasan memerlukan proyek disetujui dan akses Widi.');
  if (!members.some(person => person.id === fields.owner && person.id !== 'widi')) throw Error('Pilih anggota pelaksana.');
  const {due,time} = fields;
  const date = new Date(due+'T00:00:00Z');
  if (!/^\d{4}-\d\d-\d\d$/.test(due) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0,10)!==due ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw Error('Isi tanggal dan waktu tenggat yang valid.');
  const title=fields.title.trim(), body=fields.output.trim();
  if (!title || !body) throw Error('Isi judul tugas dan hasil yang diminta.');
  const tasks = row.project.tasks || [];
  if (tasks.some(task=>task.id===fields.id)) return row;
  const allocations = [...new Set(fields.allocations ?? [])].sort();
  if (allocations.some(day => !/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(Date.parse(day)) ||
      new Date(day).toISOString().slice(0,10) !== day)) throw Error('Periksa tanggal kerja.');
  const task = {assignedAt:Date.now(),allocations,id:fields.id, projectId:row.id, project:row.title, title, body, owner:fields.owner, due,time,
    kind:fields.kind, status:'active', version:1, sharedWith:[], blocked:'', notes:[{author:actor,text:'Tugas diberikan oleh Widi.'}]};
  if (!['lapangan','produksi','naskah'].includes(task.kind)) throw Error('Pilih jenis tugas.');
  return {...row,project:{...row.project,tasks:[...tasks,task]}};
}
