import {replayTaskEvents, shiftDay, todayWib} from './model.js';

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

export function readWorkspace(day) {
  const original = createTasks(day);
  const key = 'pj-redaksi-mandiri:agenda-v1:' + day;
  const stored = window.localStorage.getItem(key);
  if (stored === null) return {key, tasks: original, events: []};
  const events = JSON.parse(stored);
  const tasks = replayTaskEvents(original, events);
  return {key, tasks, events};
}

export function initialTasks(day) {
  try { return readWorkspace(day).tasks; }
  catch { return createTasks(day); }
}
