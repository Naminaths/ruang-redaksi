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

function shiftDay(day, offset) {
  const date = new Date(day + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function createTasks(baseDate = todayWib()) {
  const work = [
    {
      id: 'naskah-beringharjo', title: 'Pagi di Pasar Beringharjo', project: 'Wajah pasar tradisional',
      owner: 'nayu', kind: 'naskah', status: 'review', version: 2, time: '10:30', photo: true,
      body: 'Naskah feature untuk Website tentang pedagang yang membuka kios sejak subuh. Versi kedua sudah memuat hasil wawancara Resti dan keterangan foto.',
      manuscript: 'Daun pintu kios pertama terbuka ketika sebagian lorong Beringharjo masih lengang. Di meja dekat pintu masuk, gulungan kain dibuka satu per satu. Seorang pedagang membersihkan papan harga sebelum menatanya kembali di depan tumpukan batik.\n\nMenjelang siang, lorong yang tadi cukup lebar untuk gerobak mulai dipenuhi orang yang berhenti memilih corak. Di balik meja, pedagang menyisakan jalan sempit bagi tetangga kios yang masih membawa barang dari luar.',
      notes: [{ author: 'nayu', text: 'Versi 2 siap diperiksa. Kutipan pedagang sudah saya cocokkan dengan catatan wawancara.' }],
    },
    {
      id: 'wawancara-pasar', title: 'Wawancara pedagang pasar', project: 'Wajah pasar tradisional',
      owner: 'resti', kind: 'lapangan', time: '09:00', sharedWith: ['nayu'], photo: true,
      body: 'Temui pedagang sayur dan batik di Beringharjo. Catat perubahan jam buka, periksa ejaan nama dan minta izin memakai potret.',
      blocked: 'Pedagang meminta wawancara setelah jam ramai. Perlu konfirmasi jadwal pengganti.',
    },
    {
      id: 'video-transjogja', title: 'Video rute baru Trans Jogja', project: 'Mobilitas warga',
      owner: 'nuha', kind: 'produksi', time: '13:00', sharedWith: ['aski'],
      body: 'Susun video vertikal 60 detik. Buka dengan perjalanan penumpang, lalu tunjukkan titik naik dan halte tujuan.',
    },
    {
      id: 'foto-sungai', title: 'Foto warga di bantaran Code', project: 'Merawat Kali Code',
      owner: 'gigih', kind: 'lapangan', time: '11:15', offset: -1,
      body: 'Lengkapi seri foto kegiatan bersih sungai dengan potret warga. Sertakan nama lokasi dan keterangan pada tiap foto.',
    },
    {
      id: 'grafis-pangan', title: 'Revisi grafis harga pangan', project: 'Harga di pasar rakyat',
      owner: 'aski', kind: 'produksi', status: 'revision', time: '15:00',
      body: 'Perjelas satuan harga per kilogram dan sumber angka pada grafis untuk Instagram.',
      notes: [{ author: 'widi', text: 'Samakan satuan harga cabai dan bawang di panel kedua. Cantumkan tanggal pengambilan data.' }],
    },
    {
      id: 'naskah-buku', title: 'Naskah lapak buku keliling', project: 'Ruang baca warga',
      owner: 'nuha', kind: 'naskah', status: 'review', time: '16:00',
      body: 'Periksa naskah pendek tentang lapak buku keliling di selatan kota. Foto dan keterangan lokasi sudah disiapkan.',
      manuscript: 'Sore itu dua peti buku diturunkan dari sepeda dan dibuka di tepi lapangan. Buku bergambar disusun menghadap jalan. Sebuah tikar dibentangkan di bawah pohon agar pembaca bisa duduk sambil membalik halaman.\n\nKetika langit mulai gelap, buku dikumpulkan kembali. Sebagian masuk ke peti yang sama, sementara beberapa judul diletakkan paling atas untuk pembaca yang ingin melanjutkan ceritanya pada pertemuan berikutnya.',
    },
    {
      id: 'revisi-teks-video', title: 'Revisi teks video pasar', project: 'Wajah pasar tradisional',
      owner: 'nayu', kind: 'produksi', status: 'revision', time: '14:30', photo: true,
      body: 'Sesuaikan teks pembuka video pasar dengan kutipan terbaru sebelum dikirim ke meja redaksi.',
      notes: [{ author: 'widi', text: 'Perpendek teks pembuka agar kutipan narasumber terbaca utuh.' }],
    },
    {
      id: 'halte-akses', title: 'Cek akses halte bersama penumpang', project: 'Mobilitas warga',
      owner: 'resti', kind: 'lapangan', time: '08:30', offset: 1, sharedWith: ['nuha'],
      body: 'Catat waktu tempuh menuju halte bersama dua penumpang dan foto akses masuk dari trotoar.',
    },
    {
      id: 'potret-perajin', title: 'Potret perajin perak Kotagede', project: 'Ruang kerja perajin',
      owner: 'gigih', kind: 'lapangan', time: '15:30', sharedWith: ['resti'],
      body: 'Ambil foto tahapan pengerjaan perak, dari lembaran hingga produk jadi. Siapkan keterangan untuk galeri Website.',
    },
    {
      id: 'galeri-perak', title: 'Susun galeri foto Kotagede', project: 'Ruang kerja perajin',
      owner: 'aski', kind: 'produksi', time: '14:00', offset: 2, sharedWith: ['gigih'],
      body: 'Pilih enam foto proses pembuatan perak dan tulis pengantar galeri untuk Website.',
    },
    {
      id: 'rekaman-pasar', title: 'Rekaman suasana pasar pagi', project: 'Wajah pasar tradisional',
      owner: 'resti', kind: 'lapangan', status: 'done', time: '07:00', sharedWith: ['nayu'],
      body: 'Suara pembuka kios dan percakapan pedagang untuk materi video sudah diterima.',
    },
    {
      id: 'peta-sungai', title: 'Peta titik pantau Kali Code', project: 'Merawat Kali Code',
      owner: 'nayu', kind: 'produksi', offset: 8, time: '16:00',
      body: 'Siapkan peta sederhana yang menghubungkan lokasi liputan warga di sepanjang Kali Code.',
    },
  ];
  return work.map(({ offset = 0, ...task }) => ({
    initialReview: ['review','revision'].includes(task.status) ? {status:task.status, version:task.version ?? 1, note:task.notes?.at(-1)?.text} : null,
    due: shiftDay(baseDate, offset), status: 'active', blocked: '', sharedWith: [],
    version: 1, approvedVersion: null, acceptedVersion: null, notes: [], ...task,
  }));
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
