import { expect, test } from 'bun:test';
import { createTasks, members, periodTasks, priorityTask, todayWib, updateTask, visibleTasks } from '../src/model.js';

const day = '2026-11-30';

test('enam profil dapat membuka tugas yang relevan, termasuk satu keputusan naskah untuk Widi', () => {
  const tasks = createTasks(day);
  expect(members.map(member => member.id)).toEqual(['widi', 'nayu', 'nuha', 'aski', 'resti', 'gigih']);
  expect(priorityTask(tasks, 'widi', day).id).toBe('naskah-beringharjo');
  for (const member of members.filter(member => member.id !== 'widi')) {
    expect(priorityTask(tasks, member.id, day).owner).toBe(member.id);
  }
  const nayu = visibleTasks(tasks, 'nayu');
  expect(nayu.some(task => task.id === 'wawancara-pasar')).toBe(true);
  expect(nayu.some(task => task.id === 'grafis-pangan')).toBe(false);
  expect(visibleTasks(tasks, 'tidak-terdaftar')).toEqual([]);
});

test('prioritas anggota mendahulukan revisi, terlambat, hari ini lalu berikutnya', () => {
  const times = [
    ['besok', '2026-12-01', 'active'], ['telat', '2026-11-29', 'active'],
    ['hari-ini', day, 'active'], ['perbaiki', '2026-12-02', 'revision'],
    ['diperiksa', day, 'review'], ['arsip', '2026-11-28', 'done'],
  ];
  let tasks = times.map(([id, due, status]) => ({ id, due, status, time: '11:00', owner: 'nayu', sharedWith: [] }));
  for (const expected of ['perbaiki', 'telat', 'hari-ini', 'besok']) {
    expect(priorityTask(tasks, 'nayu', day).id).toBe(expected);
    tasks = tasks.filter(task => task.id !== expected);
  }
  expect(priorityTask(tasks, 'nayu', day)).toBeNull();
});

test('batas hari WIB serta pekan Senin–Minggu tidak berubah pada pergantian bulan', () => {
  expect(todayWib(new Date('2026-11-30T17:05:00Z'))).toBe('2026-12-01');
  const tasks = createTasks(day);
  const daily = periodTasks(tasks, day, 'day');
  expect(daily.some(task => task.id === 'foto-sungai')).toBe(true);
  expect(daily.some(task => task.id === 'halte-akses')).toBe(false);
  const weekly = periodTasks(tasks, day, 'week');
  expect(weekly.some(task => task.id === 'halte-akses')).toBe(true);
  expect(weekly.some(task => task.id === 'foto-sungai')).toBe(false);
  expect(periodTasks(tasks, '2026-12-06', 'week')).toEqual(weekly);
  expect(periodTasks(tasks, day, 'month').every(task => task.due.startsWith('2026-11'))).toBe(true);
});

test('permintaan revisi dan ACC memeriksa pelaku dan versi tanpa menyelesaikan tugas', () => {
  const tasks = createTasks(day);
  const id = 'naskah-beringharjo';
  const original = tasks.find(task => task.id === id);
  expect(() => updateTask(tasks, 'nayu', id, 'approve')).toThrow();
  expect(() => updateTask(tasks, 'widi', id, 'revise', '   ')).toThrow();
  const revisions = updateTask(tasks, 'widi', id, 'revise', 'Tambahkan sumber kutipan.');
  expect(() => updateTask(revisions, 'nayu', id, 'submit', '', '  ')).toThrow();
  const submitted = updateTask(revisions, 'nayu', id, 'submit', 'Sumber sudah dilengkapi.', 'Isi naskah hasil revisi.');
  const reviewed = updateTask(submitted, 'widi', id, 'approve');
  const task = reviewed.find(item => item.id === id);
  expect(task.status).toBe('active');
  expect(task.version).toBe(3);
  expect(task.approvedVersion).toBe(3);
  expect(task.manuscript).toBe('Isi naskah hasil revisi.');
  expect(task.notes.at(-1).text).toContain('disetujui');
  expect(original.status).toBe('review');
  expect(original.version).toBe(2);
  expect(() => updateTask(reviewed, 'widi', id, 'approve')).toThrow();
});

test('rekan baca tidak dapat mengubah progres, Kepala bisa menyelesaikan hambatan', () => {
  const tasks = createTasks(day);
  const id = 'wawancara-pasar';
  expect(() => updateTask(tasks, 'nayu', id, 'progress', 'Sudah dijadwalkan')).toThrow();
  expect(() => updateTask(tasks, 'aski', id, 'unblock')).toThrow();
  const updated = updateTask(tasks, 'widi', id, 'unblock', 'Reporter dapat kembali pukul sebelas.');
  expect(updated.find(task => task.id === id).blocked).toBe('');
  const progress = updateTask(updated, 'resti', id, 'progress', 'Bertemu pedagang sayur.');
  expect(progress.find(task => task.id === id).notes.at(-1).author).toBe('resti');
});

test('penerimaan bukti memiliki nomor kiriman sendiri dan tidak memberi ACC naskah', () => {
  const id = 'wawancara-pasar';
  const submitted = updateTask(createTasks(day), 'resti', id, 'submit', 'Catatan wawancara dilengkapi.');
  const accepted = updateTask(submitted, 'widi', id, 'approve').find(task => task.id === id);
  expect(accepted.status).toBe('active');
  expect(accepted.acceptedVersion).toBe(1);
  expect(accepted.approvedVersion).toBeNull();
  const updated = updateTask([accepted], 'resti', id, 'submit').at(0);
  expect(updated.version).toBe(2);
  expect(updated.acceptedVersion).toBeNull();
});
