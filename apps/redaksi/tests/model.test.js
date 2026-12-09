import { expect, test } from 'bun:test';
import { agendaRange, members, periodTasks, priorityTask, shiftAgendaDate, todayWib, updateTask, visibleTasks } from '../src/model.js';
import {createTasks} from '../src/demo-workspace.js';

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
  expect(daily.some(task => task.id === 'foto-sungai')).toBe(false);
  expect(daily.some(task => task.id === 'halte-akses')).toBe(false);
  const weekly = periodTasks(tasks, day, 'week');
  expect(weekly.some(task => task.id === 'halte-akses')).toBe(true);
  expect(weekly.some(task => task.id === 'foto-sungai')).toBe(false);
  expect(periodTasks(tasks, '2026-12-06', 'week')).toEqual(weekly);
  expect(periodTasks(tasks, day, 'month').every(task => task.due.startsWith('2026-11'))).toBe(true);
});

test('navigasi hari dan pekan mempertahankan urutan kalender melintasi tahun', () => {
  expect(shiftAgendaDate('2026-12-31', 'day', 1)).toBe('2027-01-01');
  expect(shiftAgendaDate('2027-01-01', 'day', -1)).toBe('2026-12-31');
  const nextTuesday = shiftAgendaDate('2026-12-29', 'week', 1);
  expect(nextTuesday).toBe('2027-01-05');
  expect(shiftAgendaDate(nextTuesday, 'week', -1)).toBe('2026-12-29');
  expect(agendaRange(nextTuesday, 'week')).toEqual(['2027-01-04', '2027-01-10']);
});

test('bulan yang lebih pendek memakai hari terakhir lalu mengembalikan tanggal pilihan', () => {
  const february = shiftAgendaDate('2027-01-31', 'month', 1);
  expect(february).toBe('2027-02-28');
  expect(shiftAgendaDate(february, 'month', 1, 31)).toBe('2027-03-31');
  expect(shiftAgendaDate(february, 'month', -1, 31)).toBe('2027-01-31');
  expect(shiftAgendaDate('2028-03-30', 'month', -1)).toBe('2028-02-29');
  expect(shiftAgendaDate('2028-02-29', 'month', 1, 30)).toBe('2028-03-30');
  expect(shiftAgendaDate('2026-12-31', 'month', 1)).toBe('2027-01-31');
});

test('agenda memakai batas kalender WIB dan mencakup setiap tugas sekali saat alokasi atau tenggat cocok', () => {
  const jan = '2027-01-01';
  expect(agendaRange(jan, 'day')).toEqual([jan, jan]);
  expect(agendaRange(jan, 'week')).toEqual(['2026-12-28', '2027-01-03']);
  expect(agendaRange(jan, 'month')).toEqual([jan, '2027-01-31']);
  expect(agendaRange('2028-02-19', 'month')).toEqual(['2028-02-01', '2028-02-29']);
  const tasks = [
    { id: 'terlewat', due: '2026-12-27' },
    { id: 'selesai-tahun-lalu', due: '2026-12-28' },
    { id: 'kerja-hari-ini', due: '2027-02-02', allocations: [jan, '2027-01-03'] },
    { id: 'tenggat-hari-ini', due: jan, allocations: [jan] },
    { id: 'akhir-bulan', due: '2027-01-31' },
  ];
  const ids = period => periodTasks(tasks, jan, period).map(task => task.id);
  expect(ids('day')).toEqual(['kerja-hari-ini', 'tenggat-hari-ini']);
  expect(ids('week')).toEqual(['selesai-tahun-lalu', 'kerja-hari-ini', 'tenggat-hari-ini']);
  expect(ids('month')).toEqual(['kerja-hari-ini', 'tenggat-hari-ini', 'akhir-bulan']);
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
  const updated = updateTask([accepted], 'resti', id, 'submit', 'Foto tambahan.').at(0);
  expect(updated.version).toBe(2);
  expect(updated.acceptedVersion).toBeNull();
});

test('ringkasan, bukti dan keputusan tersimpan pada versi yang diperiksa', () => {
  const id = 'wawancara-pasar';
  let tasks = createTasks(day);
  const submit = (summary, url) => updateTask(tasks, 'resti', id, 'submit', summary, undefined, url);
  expect(() => submit(' ', '')).toThrow();
  expect(() => submit('Foto pasar', 'http://contoh.id/foto')).toThrow();
  tasks = submit('Foto pasar', 'https://contoh.id/foto');
  expect(() => submit('Ganda', '')).toThrow();
  tasks = updateTask(tasks, 'widi', id, 'revise', 'Lengkapi keterangan foto.');
  tasks = submit('Keterangan dilengkapi.', '');
  tasks = updateTask(tasks, 'widi', id, 'approve');
  const { submissions } = tasks.find(task => task.id === id);
  expect(submissions.map(entry => entry.review.decision)).toEqual(['revise', 'approve']);
  expect(submissions[0].review.note).toBe('Lengkapi keterangan foto.');
  expect(submissions[0].link).toBe('https://contoh.id/foto');
  expect(submissions[1].version).toBe(2);
});
