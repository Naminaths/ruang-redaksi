import {members, visibleTasks} from './model.js';

export const statuses = {active:'Aktif', review:'Menunggu pemeriksaan', revision:'Perlu revisi', done:'Selesai'};
export function weekRange(day) {
  const date = new Date(day + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() - (date.getUTCDay()+6)%7);
  const start = date.toISOString().slice(0,10);
  date.setUTCDate(date.getUTCDate()+6);
  return [start, date.toISOString().slice(0,10)];
}

export function makeReport(tasks, member, start, end, search, status) {
  const work = [], products = [];
  const inRange = date => date >= start && date <= end;
  const query = search.trim().toLocaleLowerCase('id');
  for (const task of visibleTasks(tasks, member)) {
    const owner = members.find(person => person.id === task.owner)?.name ?? task.owner;
    if (status && task.status !== status) continue;
    if (![task.title, task.project, owner].some(value => value.toLocaleLowerCase('id').includes(query))) continue;
    if (inRange(task.due) || task.allocations?.some(inRange)) {
      let review = 'Belum ada keputusan';
      if (task.status === 'review' || task.status === 'revision') review = statuses[task.status];
      else if (task.approvedVersion === task.version) review = 'Naskah disetujui';
      else if (task.acceptedVersion === task.version) review = 'Hasil diterima';
      work.push({task, owner, review});
    }
    for (const product of task.products ?? []) {
      if (product.published && inRange(product.published.date)) products.push({task, product, owner});
    }
  }
  work.sort((a,b) => a.task.due.localeCompare(b.task.due) || a.task.title.localeCompare(b.task.title));
  products.sort((a,b) => a.product.published.date.localeCompare(b.product.published.date));
  return {work, products};
}

export function reportCsv({work, products}, goals = []) {
  const rows = [['Jenis','Tugas','Liputan','Pelaksana','Tenggat','Status','Pemeriksaan','Hambatan','Produk','Kanal','Tanggal tayang','Tautan','Pekan mulai','Target','Jumlah','Satuan','Catatan capaian']];
  for (const {task,owner,review} of work) rows.push(['Tugas',task.title,task.project,owner,task.due,statuses[task.status],review,task.blocked]);
  for (const {task,owner,product:p} of products) rows.push(['Produk terbit',task.title,task.project,owner,'','','','',p.title,p.channel,p.published.date,p.published.url]);
  for (const g of goals) rows.push(['Target pekanan','','','','','','','','','','','',g.week,g.title,g.amount,g.unit,g.note]);
  function cell(value) {
    let text = String(value ?? '');
    if (/^\s*[=+@-]|^[\t\r\n]/.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"','""') + '"';
  }
  return '\uFEFF' + rows.map(row => rows[0].map((_,i) => cell(row[i])).join(',')).join('\r\n');
}
