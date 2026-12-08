# Dialog konfirmasi Ruang Redaksi · 8 Desember 2026

## Permintaan

Pengguna meminta dialog konfirmasi di dashboard mengikuti [contoh dialog Base UI dan Motion untuk React](https://motion.dev/examples/react-base-dialog).

## Implementasi

Komponen konfirmasi menggunakan Alert Dialog dari Base UI dan animasi masuk serta keluar dari Motion untuk React. Latar meredup dan panel muncul dengan sedikit perubahan ukuran dan posisi. Preferensi pengurangan gerak menonaktifkan transisi. Komponen memakai warna, huruf, tombol dan gradasi dashboard. Kode dialog dimuat terpisah dari berkas JavaScript awal.

Penerapannya mencakup peninjauan usulan liputan, pengiriman hasil atau naskah, persetujuan hasil, permintaan revisi, penandaan hambatan teratasi, pencatatan tayang, dan penonaktifan akses editorial. Catatan, kolom publikasi, serta pilihan keputusan ditempatkan dalam dialog yang sama sehingga alur mempertahankan satu langkah pengisian dan konfirmasi. Dialog di dalam detail tugas menutup kembali ke detail. [Panduan integrasi publik Motion](https://motion.dev/docs/base-ui)

## Verifikasi

- Uji browser pada desktop dan HP mencakup pemilihan usulan, pengisian catatan, pembatalan, persetujuan, kiriman Resti, revisi dan pencatatan tayang. Lebar yang diuji mencakup 320, 390 dan 1.440 piksel. Fokus keyboard tetap di dalam dialog dan kembali ke pemicu atau judul terkait jika aksi sudah selesai.
- Pada simulasi pengelolaan akses, Batal tidak mengirim perubahan. Ketika server menolak penyimpanan, pesan galat muncul dan pengguna dapat mencoba kembali. Saat permintaan tertunda tombol konfirmasi terkunci.
- Dua tab Widi dipakai untuk memeriksa perubahan versi atau status selama dialog terbuka. Konfirmasi lama diblokir dan draf pengguna masih terlihat. Animasi keluar mempertahankan panel dan latar sampai transisi selesai.
- Semua 28 tes Bun lulus dan build produksi berhasil. Vite memberi peringatan bahwa direktif `use client` pada pustaka UI diabaikan saat membuat bundel aplikasi klien. Pengujian memakai data demo atau respons API uji.

## Alert hasil tindakan dan jarak detail tugas

Pengguna meminta alert di tengah layar dengan transisi halus saat melakukan konfirmasi. Pengguna kemudian meminta agar alert diselesaikan lebih dahulu, lalu padding detail tugas dirapikan supaya naskah, tombol pemeriksaan dan bagian publikasi lebih mudah dibaca.

Implementasi mempertahankan konfirmasi sebelum keputusan. Setelah penyimpanan berhasil, pesan hasil muncul di tengah untuk usulan, penugasan, tindakan tugas, publikasi, dan perubahan akses. Pesan dapat ditutup langsung dan hilang otomatis setelah lima detik. Pengarahan pointer mouse atau fokus keyboard menahan pesan. Animasi mengikuti pengaturan pengurangan gerak perangkat.

Detail tugas kini memakai jarak antarbagian yang konsisten dan padding responsif. Pada data demo, pembatalan dan persetujuan naskah diuji di desktop dan HP, termasuk posisi pesan, penutupan manual, penutupan otomatis, dan preferensi pengurangan gerak. Uji detail Widi pada lebar 320, 390 dan 1338 piksel serta detail Resti pada 360 piksel tidak menunjukkan luapan horizontal. Jarak dari tombol pemeriksaan ke bagian publikasi terukur 24 piksel pada HP dan 32 piksel pada desktop.

## Gagal menyimpan dan mencoba lagi

Pengguna meminta agar Widi dan anggota melihat alasan kegagalan di tengah layar dan dapat mencoba menyimpan lagi tanpa kehilangan isian.

Formulir editorial mempertahankan draf dan tombol keputusan asal. Alert menyediakan Coba lagi dan Kembali untuk memperbaiki isian. Permintaan yang masih berjalan mengunci percobaan berikutnya. Tindakan tugas pada server menyimpan identitas permintaan dalam transaksi yang sama dengan perubahan dan riwayat aktivitas.

Uji browser dengan respons layanan simulasi memeriksa usulan Resti di layar 360 piksel dan penolakan Widi di layar 1338 piksel. Dua kegagalan berturut-turut menampilkan alasan terbaru, isi formulir tetap tersedia, dan pilihan Tolak tetap terkirim. Uji demo pada lebar 375 piksel memeriksa percobaan ulang revisi naskah setelah kegagalan penyimpanan. Tes basis data memeriksa pengiriman ulang progres setelah respons hilang.

## Desain alert bergaya fintech

Pengguna meminta desain ulang notifikasi alert dengan gaya aplikasi fintech, posisi di tengah layar, dan animasi. Kartu hasil menggantikan bentuk pesan sukses mendatar. Kartu memakai ikon centang hijau untuk sukses dan silang koral untuk gagal, dengan lingkaran yang mengembang dan goresan ikon yang muncul sekali. Pesan hasil dan alasan gagal tetap berupa teks. Alert gagal menampilkan Kembali dan Coba lagi. Pengaturan pengurangan gerak menampilkan ikon dan kartu secara langsung. Target pekanan Widi juga menggunakan kartu sukses yang sama.

Verifikasi dilakukan menggunakan data demo. Pada lebar 320 dan 1338 piksel, kedua kartu tepat di tengah tanpa luapan horizontal. Percobaan ulang revisi tugas berhasil setelah simulasi kegagalan penyimpanan. Pada lebar 390 piksel, usulan Resti menghasilkan pesan yang hilang otomatis dan penyimpanan target Widi menampilkan desain yang sama. Sebanyak 33 tes Bun lulus dan build produksi berhasil.

## Desain dialog sebelum keputusan

Pengguna meminta dialog konfirmasi mengikuti desain alert fintech, muncul di tengah dengan animasi halus, dan nyaman digunakan di HP. Contoh yang disebut adalah persetujuan naskah dan permintaan revisi Widi.

Dialog konfirmasi memakai kartu bergradasi, ikon tindakan Lucide dan animasi cincin satu kali yang juga dipakai alert hasil. Judul dan konteks tindakan rata tengah, sedangkan label dan isian catatan rata kiri. Tombol dapat berpindah baris mengikuti ruang yang tersedia. Preferensi pengurangan gerak perangkat berlaku untuk kartu dan ikon.

Uji browser dengan data demo mencakup pembatalan, pengisian catatan, persetujuan naskah, serta pengiriman revisi. Pada viewport 1338 × 900, 320 × 568, dan 390 × 410 piksel, dialog berada di tengah tanpa luapan horizontal. Semua 33 tes Bun lulus dan build produksi berhasil.

## Status menyimpan dan durasi alert hasil

Pengguna meminta animasi penyimpanan bergaya fintech dan tombol terkunci sampai hasil tersedia. Permintaan berikutnya mengganti durasi pesan hasil menjadi dua detik dan menghapus tombol penutup.

Selama permintaan berlangsung, kartu menampilkan jam pasir dan cincin berputar. Saat pengurangan gerak aktif, jam pasir tampil statis. Alert berhasil dan gagal mulai menutup setelah dua detik. Ketentuan ini menggantikan lima detik, jeda saat diarahkan dengan mouse, dan tombol penutup pada alert berhasil, serta tombol Kembali pada alert gagal. Coba lagi tersedia pada alert gagal. Jika alert gagal tertutup, formulir tetap menyimpan draf dan dapat dikirim ulang. Dialog keputusan menunggu pilihan pengguna dan kartu penyimpanan menunggu hasil.

Uji browser dengan respons layanan simulasi tertunda memeriksa persetujuan naskah Widi pada lebar 1338 piksel, revisi pada 320 piksel dengan pengurangan gerak, serta usulan Resti pada 390 piksel. Selama permintaan tertunda, pengiriman berulang dan Escape tidak membatalkan atau menggandakan keputusan. Setelah gagal, catatan tetap tersedia untuk pengiriman ulang dari formulir atau lewat Coba lagi. Tes Bun melaporkan 33 lulus.

## Garis sisa waktu alert hasil

Pengguna meminta garis tipis di bawah alert berhasil dan gagal agar sisa waktu dua detik terlihat, dengan gerak halus dan warna yang mengikuti status.

Garis tiga piksel menyusut dari penuh ke kosong dalam dua detik, berwarna hijau untuk berhasil dan koral untuk gagal. Saat pengurangan gerak aktif, garis berubah dalam dua langkah. Saat Coba lagi ditekan, hitung mundur lama dihentikan. Hasil berikutnya memulai hitung mundur baru.

Uji browser untuk usulan Resti dengan respons layanan simulasi pada lebar 1338 dan 320 piksel memeriksa durasi, penyusutan, warna, posisi di dalam kartu, percobaan ulang yang tertunda, dan draf setelah alert gagal menutup. Semua 33 tes Bun lulus dan build produksi berhasil.

## Animasi berulang pada ikon konfirmasi

Pengguna meminta animasi pada dialog Setujui naskah terus berulang selama menunggu keputusan. Ikon Lucide kini tampil utuh dan berdenyut bersama cincin, menggantikan animasi satu kali pada tahap konfirmasi. Saat pengurangan gerak aktif, ikon tampil statis.

Pada pratinjau Widi 999 × 796 piksel, kedua animasi masih berjalan setelah lebih dari lima detik. Pada 320 × 568 piksel dengan pengurangan gerak aktif, animasi berhenti dan tombol Batal menutup konfirmasi. Build produksi berhasil.

## Denyut ikon alert hasil

Pengguna meminta ikon berhasil dan gagal ikut berulang selama alert tampil dengan batas dua detik dan garis progres yang sama. Centang atau silang beserta cincin kini mengembang dan mengecil perlahan. Animasi berlaku bagi perangkat yang mengizinkan gerakan.

Pada pratinjau Resti, pengujian pengajuan usulan berhasil dan simulasi kegagalan penyimpanan mencakup lebar 999 dan 320 piksel. Kedua ikon melewati satu siklus penuh, garis progres menyusut dengan durasi 2.000 milidetik, dan kedua alert hilang otomatis. Dengan pengurangan gerak aktif, ikon statis dan garis tetap menghitung mundur. Build produksi berhasil.

## Transisi dari menyimpan ke hasil

Pengguna meminta Motion memperhalus pergantian jam pasir menjadi ikon berhasil atau gagal. Pada perpindahan hasil dalam dialog yang sama, atau ke alert pada ruang kerja yang sama, jam pasir memudar dan ikon hasil muncul di tempatnya. Garis progres mulai berjalan ketika transisi masuk ikon selesai. Pengurangan gerak langsung menampilkan hasil dan memulai dua detiknya.

Pengujian memakai data demo dan respons penyimpanan tertunda. Pada usulan Resti di desktop 999 piksel, rekaman bingkai menunjukkan jam pasir dan ikon hasil sempat sama-sama terlihat, lalu garis bergerak sekitar dua detik untuk hasil berhasil dan gagal. Pada lebar 320 piksel dengan pengurangan gerak aktif, garis mulai saat hasil tampil. Uji persetujuan Widi dari Laporan mingguan mencakup kegagalan, Coba lagi, dan hasil berhasil dengan hitung mundur baru. Build produksi dan 33 tes Bun lulus.
