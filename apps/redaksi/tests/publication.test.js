import {expect, test} from 'bun:test';
import {replayTaskEvents, updateTask} from '../src/model.js';
import {createTasks} from '../src/demo-workspace.js';
import {publicationStatus} from '../src/publication.js';

test('dua kanal mempertahankan versi dan tanggal publikasinya sendiri', () => {
  let tasks = createTasks('2026-11-30');
  const id = 'naskah-beringharjo';
  const task = () => tasks.find(item => item.id === id);
  const write = (fields, actor = 'widi') => { tasks = updateTask(tasks, actor, id, 'publication', fields); };
  const plan = {mode:'new', version:2, title:'Pasar pagi', format:'Artikel', target:'2026-11-29', channel:'Website', id:'web'};
  expect(() => write(plan, 'nayu')).toThrow();
  write(plan);
  write({...plan, id:'ig', channel:'Instagram', format:'Video'});
  const publish = {mode:'publish', version:2, revision:1, id:'web', date:'2020-01-01', url:'https://contoh.id/pasar'};
  expect(() => write(publish)).toThrow();
  tasks = updateTask(tasks, 'widi', id, 'approve');
  expect(task().status).toBe('active');
  expect(() => write({...publish,date:'2999-01-01'})).toThrow();
  expect(() => write({...publish,url:''})).toThrow();
  write(publish);
  expect(task().status).toBe('active');
  expect(() => write(publish)).toThrow();
  expect(publicationStatus(task(),task().products[1])).toBe('Siap terbit');
  tasks = updateTask(tasks,'nayu',id,'submit','Naskah diperbarui.','Naskah baru.');
  tasks = updateTask(tasks,'widi',id,'approve');
  expect(publicationStatus(task(),task().products[1])).toBe('Terjadwal');
  write({...task().products[1], mode:'edit', version:3});
  write({...publish,id:'ig',version:3,revision:2,date:'2020-01-02',url:'https://contoh.id/video'});
  expect(task().status).toBe('done');
  write({...plan, version:3, id:'threads', channel:'Threads'});
  expect(task().status).toBe('active');
  write({...publish, id:'threads', version:3});
  expect(task().status).toBe('done');
  expect(task().products.slice(0,2).map(p=>[p.version,p.published.date,p.published.url])).toEqual([
    [2,'2020-01-01','https://contoh.id/pasar'],[3,'2020-01-02','https://contoh.id/video']]);
});

test('riwayat demo yang sudah terbit pulih, termasuk kiriman lama sesudah terbit', () => {
  const original = createTasks('2026-11-30');
  const task = 'naskah-beringharjo';
  const event = (action, text) => ({actor:'widi', task, action, text});
  const events = [
    event('approve', ''),
    event('publication', {mode:'new', id:'web', version:2, title:'Pasar', format:'Artikel', target:'2020-01-01', channel:'Website'}),
    event('publication', {mode:'publish', id:'web', version:2, revision:1, date:'2020-01-01', url:'https://contoh.id/pasar'}),
  ];
  const restored = () => replayTaskEvents(original, events).find(item => item.id === task);
  expect(restored().status).toBe('done');
  events.push({actor:'nayu', task, action:'submit', text:'Versi baru', manuscript:'Teks baru'});
  expect(restored()).toMatchObject({status:'review', version:3});
  events.push(event('approve', ''));
  expect(restored()).toMatchObject({status:'active', approvedVersion:3});
});
