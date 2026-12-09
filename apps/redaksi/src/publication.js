export const channels = ['Website', 'Kumparan', 'Instagram', 'TikTok', 'Threads'];

export function publicationStatus(task, product) {
  if (product.published) return 'Terbit';
  return task.approvedVersion === product.version && task.version === product.version ? 'Siap terbit' : 'Terjadwal';
}

export function withPublicationStatus(task) {
  if (task.kind !== 'naskah' || !['active', 'done'].includes(task.status) ||
      !task.version || task.approvedVersion !== task.version) return task;

  const products = task.products ?? [];
  if (!products.some(product => product.version === task.version && product.published)) return task;
  const status = products.every(product => product.published) ? 'done' : 'active';
  return task.status === status ? task : {...task, status};
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function changePublication(task, actor, fields, today, at) {
  if (actor !== 'widi' || task.kind !== 'naskah') throw Error('Publikasi hanya dapat dikelola Widi pada tugas naskah.');
  const products = task.products ?? [];
  const current = products.find(item => item.id === fields.id);
  if (!fields.id || (fields.mode === 'new' ? current : !current)) throw Error('Produk berubah. Buka kembali detail tugas.');
  if (current && (current.published || fields.revision !== current.revision)) throw Error('Produk sudah berubah. Periksa data terbaru.');
  if (fields.version !== task.version) throw Error('Versi naskah berubah. Periksa versi terbaru.');
  let product;
  if (fields.mode === 'publish') {
    if (publicationStatus(task, current) !== 'Siap terbit') throw Error('Produk harus merujuk ke versi terbaru yang disetujui.');
    if (!validDate(fields.date) || fields.date > today) throw Error('Tanggal tayang maksimal hari ini WIB.');
    const url = fields.url.trim();
    if (!/^https:\/\//i.test(url) || !URL.canParse(url)) throw Error('Masukkan tautan publikasi HTTPS yang valid.');
    product = {...current, published: {date: fields.date, url, at}, revision: current.revision + 1};
  } else {
    if (!['new', 'edit'].includes(fields.mode) || !channels.includes(fields.channel) || !validDate(fields.target) ||
        !fields.title.trim() || !fields.format.trim()) throw Error('Lengkapi judul, format, kanal, dan tanggal target.');
    if (!task.manuscript?.trim()) throw Error('Naskah belum tersedia.');
    product = {id: fields.id, title: fields.title.trim(), format: fields.format.trim(), channel: fields.channel,
      target: fields.target, version: fields.version, revision: (current?.revision ?? 0) + 1};
  }
  return {...task, products: current ? products.map(item => item.id === current.id ? product : item) : [...products, product]};
}
