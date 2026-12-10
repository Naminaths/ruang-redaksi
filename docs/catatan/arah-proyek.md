# Arah Ruang Redaksi

Repository mandiri menggantikan checkout cabang manajerial-pj sebagai tempat pengembangan beranda Widi dan lima anggota. [Keputusan repository](2026-11-30-repository-ruang-redaksi.md) · [PRD](../PRD-dashboard-tim-redaksi.md)

Pengguna memilih prioritas data bersama serta mengoreksi urutan pendaftaran. Semua pengguna masuk dahulu melalui Google, kemudian pengelola menetapkan profil dan hak akses mereka. Ruang kerja tim menggunakan data server dan pratinjau contoh dibuka terpisah. Anggota memperoleh profil setelah login. Pengguna kemudian menetapkan `timitpandanganjogja@gmail.com` sebagai akun baku Admin pengelola dashboard. Untuk akun ini, verifikasi identitas Google menggantikan penunjukan pengelola pertama lewat terminal. [Keputusan dan verifikasi ruang kerja tim](2026-12-08-ruang-kerja-tim.md)

Beranda Admin menjadi halaman awal pemilik setelah login, menggantikan halaman akses mandiri. Pemilik melihat aktivitas editorial dan mengelola profil anggota dari halaman yang sama. [Keputusan Beranda Admin](2026-12-08-beranda-admin.md)

Pengembangan berlanjut dari beranda ke pengajuan usulan, keputusan Widi dan proyek dari usulan yang disetujui. [Halaman Liputan](2026-11-30-halaman-liputan.md)

Proyek yang telah disetujui dapat dilanjutkan ke penugasan Widi dan beranda anggota. [Penugasan proyek liputan](2026-11-30-penugasan-liputan.md)

Setelah penugasan, anggota menyerahkan hasil dan Widi memeriksa tiap versi. [Pengumpulan hasil tugas](2026-11-30-pengumpulan-hasil.md)

Dalam [rancangan Tiptap tahap pertama](2026-12-08-rancangan-editor-tiptap.md), pengguna menetapkan editor khusus isi naskah dan draf otomatis yang dapat dilanjutkan pada perangkat yang sama setelah tab ditutup. Pada 8 Desember 2026 pengguna menyetujui rancangan tersebut. Tiptap dan draf lokal sudah diterapkan pada isi naskah. Anggota dapat melanjutkan tulisan dan format dengan akun serta profil browser yang sama. Widi menerima versi berformat setelah anggota mengirimnya. Mengikuti koreksi pengguna atas tampilan awal, editor kini memakai [toolbar resmi Tiptap UI dan lembar naskah responsif](2026-12-08-rancangan-editor-tiptap.md#koreksi-tampilan-editor). Tampilan [Baca naskah di Detail tugas](2026-12-08-rancangan-editor-tiptap.md#baca-naskah-di-detail-tugas) memakai tipografi editor yang sama untuk Widi dan anggota, termasuk pada kiriman berupa teks polos. [Riwayat kiriman naskah](2026-12-08-rancangan-editor-tiptap.md#riwayat-kiriman-naskah) menempatkan versi terbaru di atas dan menunjukkan keputusan serta catatan Widi pada masing-masing versi. Dari riwayat ini, Widi dan anggota dapat [membandingkan teks dua versi kiriman](2026-12-08-rancangan-editor-tiptap.md#bandingkan-versi-kiriman) dan [melompat ke setiap tambahan atau penghapusan](2026-12-08-rancangan-editor-tiptap.md#navigasi-antarperubahan). Pilihan [jenis perubahan](2026-12-08-rancangan-editor-tiptap.md#filter-jenis-perubahan) menyaring teks yang ditandai beserta tujuan navigasinya. [Jumlah bagian per filter](2026-12-08-rancangan-editor-tiptap.md#jumlah-bagian-pada-filter) terlihat bersamaan sebelum pilihan diubah. [Pilihan bernilai nol](2026-12-08-rancangan-editor-tiptap.md#pilihan-filter-bernilai-nol) tetap terlihat dan dinonaktifkan, dengan alasan singkat di bawah masing-masing pilihan.

Setelah pemeriksaan naskah, Widi mengelola [publikasi per kanal](2026-11-30-publikasi-per-kanal.md) dari detail tugas. Pilihan kanal pada jadwal produk menampilkan [logo dan nama platform](2026-12-08-logo-kanal-publikasi.md).

Produk per kanal dapat ditelusuri dari [Kalender terbit](2026-11-30-kalender-terbit.md) ke tugas asal. Filter dan daftar produk menampilkan [logo kanal yang sama dengan Jadwal produk](2026-12-08-logo-kanal-publikasi.md#kalender-terbit). Teks [Semua kanal](2026-12-08-logo-kanal-publikasi.md#tipografi-semua-kanal) tampil dalam satu baris.

Perapian kartu Kalender terbit dilanjutkan dengan daftar produk di samping kalender pada layar lebar dan di bawah kalender pada layar sempit. Penanda tanggal serta status produk mengikuti tema gradasi Widi dan anggota. [Tinjauan tata letak Kalender terbit](2026-12-07-rapikan-kalender-terbit.md)

Widi dapat meninjau pekerjaan dan produk divisi dalam [Laporan mingguan](2026-11-30-laporan-mingguan.md). Daftar Produk terbit memakai [logo dan nama kanal yang sama dengan kalender](2026-12-08-logo-kanal-publikasi.md#produk-terbit-di-laporan-mingguan).

Laporan mingguan memakai satu kartu untuk filter dan tombol serta satu kartu persegi panjang untuk judul dan daftar Tugas. Koreksi ini menggantikan susunan asimetris. Perapian halaman menyelaraskan ketiga tabel dan menempatkan formulir pengaturan di dalam kartu Target pekanan. [Perapian kartu Laporan mingguan](2026-12-07-kartu-laporan-mingguan.md)

[Notifikasi dan pengingat reporter](2026-12-03-notifikasi-dan-pengingat-reporter.md) menghubungkan aktivitas tugas ke header dan tenggat reporter ke Google Kalender. [Panel notifikasi](2026-12-08-panel-notifikasi.md) memakai Motion saat dibuka dan ditutup serta membedakan status baca lewat teks, ikon dan latar.

Untuk penugasan reporter, pengguna mengganti jeda awal 30 menit dengan pengingat 24 jam, 12 jam, dan 1 jam sebelum tenggat dan meminta penyiapan OAuth Google Kalender. [Keputusan pengingat reporter](2026-12-03-notifikasi-dan-pengingat-reporter.md)

Untuk keputusan editorial dan penonaktifan akses, dialog konfirmasi memakai Base UI dan animasi Motion dengan tema gradasi dashboard. Dialog konfirmasi dan pesan hasil memakai kartu bergaya fintech di tengah layar. Saat menunggu keputusan, [ikon dan cincin berdenyut berulang](2026-12-08-dialog-konfirmasi.md#animasi-berulang-pada-ikon-konfirmasi). Selama penyimpanan, cincin pada ikon jam pasir berputar dan tindakan dikunci. [Ikon berhasil dan gagal berdenyut selama alert tampil](2026-12-08-dialog-konfirmasi.md#denyut-ikon-alert-hasil). [Hitung mundur dimulai setelah ikon hasil muncul](2026-12-08-dialog-konfirmasi.md#transisi-dari-menyimpan-ke-hasil). Garis tipis di bawah kartu menunjukkan sisa waktu dua detik sebelum alert hasil menutup otomatis, hijau untuk berhasil dan koral untuk gagal. Jika penyimpanan gagal, Widi dan anggota dapat membaca alasannya dan mencoba lagi dengan isian yang sama. Detail tugas memberi jarak antarbagian pada desktop dan HP. [Dialog konfirmasi dan detail tugas](2026-12-08-dialog-konfirmasi.md)

Pemilih periode agenda, status tugas dan tab Liputan beralih dari penanda aktif statis ke indikator geser dan transisi sesuai arah pilihan. [Interaksi tab Ruang Redaksi](2026-12-08-smooth-tabs.md)

Perubahan menu utama kini memakai transisi singkat pada konten tujuan. Tautan ke bagian Beranda tetap langsung menuju bagiannya. [Transisi antarmenu](2026-12-08-smooth-tabs.md#transisi-antarmenu)

Di HP, pemunculan dan penutupan panel secara langsung diganti dengan geseran dari atau ke sisi kiri. Memilih tujuan tetap langsung membuka halaman. [Menu samping di HP](2026-12-08-smooth-tabs.md#menu-samping-di-hp)

Pada menu desktop dan HP, garis aktif statis diganti dengan [penanda pilihan yang bergerak](2026-12-08-smooth-tabs.md#penanda-pilihan-menu-samping). [Pemilih profil di header](2026-12-08-smooth-tabs.md#pemilih-profil-di-header) menggunakan penanda yang senada dan memperlihatkan nama profil aktif di HP.

Komponen antarmuka memakai [shadcn/ui dan Tailwind CSS](2026-12-03-komponen-shadcn.md), dengan ikon Lucide React dan tata letak sederhana yang mengikuti dashboard Studio.

[Periode agenda beranda](2026-12-03-periode-agenda.md) mengikuti tanggal kerja atau tenggat. Review dan revisi di luar periode tetap dapat dibuka dari daftar terpisah.

Rancangan [navigasi tanggal agenda](../../concepts_brief.md) masuk tahap tinjauan. Rancangan memperluas pilihan periode berjalan ke periode lain dengan tanggal acuan yang tetap saat berganti tampilan. [Keputusan pengguna](2026-12-03-periode-agenda.md)

Navigasi tanggal agenda kini diterapkan di beranda. Keputusan akhir bulan dan pembaruan implementasi tercatat di [periode agenda beranda](2026-12-03-periode-agenda.md).

Antrean tugas Widi dan Tugas saya anggota memakai pemilih status bersegmen, periode di kepala kartu, dan baris dengan konteks liputan serta status yang menyesuaikan lebar. Tautan langsung membuka posisi kartu setelah agenda siap. [Perapian daftar tugas](2026-12-07-peringatan-antrean-tugas.md)

Judul beranda menyapa profil aktif sesuai [jam lokal perangkat](2026-12-03-sapaan-beranda.md).

Setelah menyetujui pratinjau, pengguna menetapkan [tema dashboard](2026-12-07-tema-dashboard.md) sebagai tampilan bawaan untuk Widi dan anggota.

Tampilan Liputan Widi dan anggota mengikuti tema gradasi bawaan, dengan pemilih Usulan dan Proyek, baris usulan, serta formulir penugasan yang menyesuaikan lebar layar. [Tinjauan tata letak Liputan](2026-12-07-rapikan-liputan.md)

Tanda “pj.” diganti dengan [logo Pandangan Jogja dari lampiran pengguna](2026-12-08-logo-pandangan-jogja.md).

Tab browser Ruang Redaksi memakai [huruf P dari logo resmi Pandangan Jogja](2026-12-08-logo-pandangan-jogja.md#favicon-ruang-redaksi) agar mudah dikenali pada ukuran kecil.

Logo resmi berpindah dari atas judul ke [bagian bawah navigasi desktop dan HP](2026-12-08-logo-pandangan-jogja.md#posisi-logo-dalam-navigasi). Pada [halaman login dan Beranda Admin](2026-12-08-logo-pandangan-jogja.md#posisi-logo-pada-login-dan-beranda-admin), logo diletakkan di bawah konten dengan perataan dan ukuran yang sama.

Pengguna menetapkan dashboard-tim.pandanganjogja.com di AWS EC2 dengan CloudPanel sebagai tujuan produksi Ruang Redaksi. Paket rilis memisahkan kode aplikasi dari data tim yang disimpan pada disk persisten. [Persiapan dan verifikasi produksi](2026-12-09-kesiapan-produksi.md)

Mulai 9 Desember 2026, perubahan pada main ditujukan ke staging setelah tes dan build. Rilis produksi memerlukan persetujuan Naminaths. Lihat [keputusan CI dan staging](2026-12-09-ci-staging.md).

Tugas naskah yang sudah disetujui kini otomatis selesai setelah seluruh produk tayang. Aturan ini menggantikan alur yang berhenti pada Naskah disetujui. Lihat [penyelesaian tugas setelah publikasi](2026-12-09-status-tugas-terbit.md).

Domain produksi kini dikhususkan untuk ruang kerja tim. Uji alur memakai demo lokal atau staging. [Keputusan produksi tanpa demo](2026-12-09-produksi-tanpa-demo.md)

Pada kartu masuk, keputusan 9 Desember menggantikan posisi logo di footer tanggal 8 Desember. Logo Pandangan Jogja berada di tengah, tepat di atas judul masuk. [Posisi logo pada kartu masuk](2026-12-09-logo-login.md)

Halaman masuk kini diawali pilihan Dashboard Redaksi atau Dashboard Studio sebelum login Google masing-masing. [Pilihan dashboard](2026-12-09-logo-login.md#pilih-dashboard)

Dashboard Studio menggunakan jalur /studio/ di domain bersama. Uji penerapan dilakukan di staging. [Keputusan alamat Studio](2026-12-09-logo-login.md)

10 Desember 2026. Pengguna menyetujui portal Meja Kerja Pandangan Jogja untuk staging dan mengoreksi posisi ilustrasi pada pemilih di HP. Urutan yang disetujui adalah logo, ilustrasi, judul, lalu pilihan Redaksi dan Studio. [Portal Meja Kerja di staging](2026-12-10-portal-meja-kerja-staging.md)
