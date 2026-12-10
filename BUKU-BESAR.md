# Buku Besar Dashboard Pandangan Jogja

Dokumen gabungan otomatis. Ringkasan arah disusun pada 16 November 2026 (Asia/Jakarta).

Buku ini menyatukan **46 dokumen sumber**. Bagian awal berisi arah dan keputusan; bagian akhir menyimpan isi lengkap seluruh sumber, termasuk riwayat yang sudah diganti.

Jangan mengedit hasil gabungan ini langsung. Ubah [arah proyek](docs/catatan/arah-proyek.md), tambahkan catatan di docs/catatan/, atau perbarui dokumen sumber, lalu jalankan bun run notes:sync. Saat bun run dev aktif, perubahan catatan digabung otomatis; bun run build juga melakukan sinkronisasi.

## Isi buku

- [Arah, keputusan, dan prioritas](#arah-keputusan-dan-prioritas)
- [Daftar sumber](#daftar-sumber)
- [Arsip lengkap catatan](#arsip-lengkap-catatan)

## Arah, keputusan, dan prioritas

# Arah Ruang Redaksi

Repository mandiri menggantikan checkout cabang manajerial-pj sebagai tempat pengembangan beranda Widi dan lima anggota. [Keputusan repository](docs/catatan/2026-11-30-repository-ruang-redaksi.md) · [PRD](docs/PRD-dashboard-tim-redaksi.md)

Pengguna memilih prioritas data bersama serta mengoreksi urutan pendaftaran. Semua pengguna masuk dahulu melalui Google, kemudian pengelola menetapkan profil dan hak akses mereka. Ruang kerja tim menggunakan data server dan pratinjau contoh dibuka terpisah. Anggota memperoleh profil setelah login. Pengguna kemudian menetapkan `timitpandanganjogja@gmail.com` sebagai akun baku Admin pengelola dashboard. Untuk akun ini, verifikasi identitas Google menggantikan penunjukan pengelola pertama lewat terminal. [Keputusan dan verifikasi ruang kerja tim](docs/catatan/2026-12-08-ruang-kerja-tim.md)

Beranda Admin menjadi halaman awal pemilik setelah login, menggantikan halaman akses mandiri. Pemilik melihat aktivitas editorial dan mengelola profil anggota dari halaman yang sama. [Keputusan Beranda Admin](docs/catatan/2026-12-08-beranda-admin.md)

Pengembangan berlanjut dari beranda ke pengajuan usulan, keputusan Widi dan proyek dari usulan yang disetujui. [Halaman Liputan](docs/catatan/2026-11-30-halaman-liputan.md)

Proyek yang telah disetujui dapat dilanjutkan ke penugasan Widi dan beranda anggota. [Penugasan proyek liputan](docs/catatan/2026-11-30-penugasan-liputan.md)

Setelah penugasan, anggota menyerahkan hasil dan Widi memeriksa tiap versi. [Pengumpulan hasil tugas](docs/catatan/2026-11-30-pengumpulan-hasil.md)

Dalam [rancangan Tiptap tahap pertama](docs/catatan/2026-12-08-rancangan-editor-tiptap.md), pengguna menetapkan editor khusus isi naskah dan draf otomatis yang dapat dilanjutkan pada perangkat yang sama setelah tab ditutup. Pada 8 Desember 2026 pengguna menyetujui rancangan tersebut. Tiptap dan draf lokal sudah diterapkan pada isi naskah. Anggota dapat melanjutkan tulisan dan format dengan akun serta profil browser yang sama. Widi menerima versi berformat setelah anggota mengirimnya. Mengikuti koreksi pengguna atas tampilan awal, editor kini memakai [toolbar resmi Tiptap UI dan lembar naskah responsif](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#koreksi-tampilan-editor). Tampilan [Baca naskah di Detail tugas](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#baca-naskah-di-detail-tugas) memakai tipografi editor yang sama untuk Widi dan anggota, termasuk pada kiriman berupa teks polos. [Riwayat kiriman naskah](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#riwayat-kiriman-naskah) menempatkan versi terbaru di atas dan menunjukkan keputusan serta catatan Widi pada masing-masing versi. Dari riwayat ini, Widi dan anggota dapat [membandingkan teks dua versi kiriman](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#bandingkan-versi-kiriman) dan [melompat ke setiap tambahan atau penghapusan](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#navigasi-antarperubahan). Pilihan [jenis perubahan](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#filter-jenis-perubahan) menyaring teks yang ditandai beserta tujuan navigasinya. [Jumlah bagian per filter](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#jumlah-bagian-pada-filter) terlihat bersamaan sebelum pilihan diubah. [Pilihan bernilai nol](docs/catatan/2026-12-08-rancangan-editor-tiptap.md#pilihan-filter-bernilai-nol) tetap terlihat dan dinonaktifkan, dengan alasan singkat di bawah masing-masing pilihan.

Setelah pemeriksaan naskah, Widi mengelola [publikasi per kanal](docs/catatan/2026-11-30-publikasi-per-kanal.md) dari detail tugas. Pilihan kanal pada jadwal produk menampilkan [logo dan nama platform](docs/catatan/2026-12-08-logo-kanal-publikasi.md).

Produk per kanal dapat ditelusuri dari [Kalender terbit](docs/catatan/2026-11-30-kalender-terbit.md) ke tugas asal. Filter dan daftar produk menampilkan [logo kanal yang sama dengan Jadwal produk](docs/catatan/2026-12-08-logo-kanal-publikasi.md#kalender-terbit). Teks [Semua kanal](docs/catatan/2026-12-08-logo-kanal-publikasi.md#tipografi-semua-kanal) tampil dalam satu baris.

Perapian kartu Kalender terbit dilanjutkan dengan daftar produk di samping kalender pada layar lebar dan di bawah kalender pada layar sempit. Penanda tanggal serta status produk mengikuti tema gradasi Widi dan anggota. [Tinjauan tata letak Kalender terbit](docs/catatan/2026-12-07-rapikan-kalender-terbit.md)

Widi dapat meninjau pekerjaan dan produk divisi dalam [Laporan mingguan](docs/catatan/2026-11-30-laporan-mingguan.md). Daftar Produk terbit memakai [logo dan nama kanal yang sama dengan kalender](docs/catatan/2026-12-08-logo-kanal-publikasi.md#produk-terbit-di-laporan-mingguan).

Laporan mingguan memakai satu kartu untuk filter dan tombol serta satu kartu persegi panjang untuk judul dan daftar Tugas. Koreksi ini menggantikan susunan asimetris. Perapian halaman menyelaraskan ketiga tabel dan menempatkan formulir pengaturan di dalam kartu Target pekanan. [Perapian kartu Laporan mingguan](docs/catatan/2026-12-07-kartu-laporan-mingguan.md)

[Notifikasi dan pengingat reporter](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md) menghubungkan aktivitas tugas ke header dan tenggat reporter ke Google Kalender. [Panel notifikasi](docs/catatan/2026-12-08-panel-notifikasi.md) memakai Motion saat dibuka dan ditutup serta membedakan status baca lewat teks, ikon dan latar.

Untuk penugasan reporter, pengguna mengganti jeda awal 30 menit dengan pengingat 24 jam, 12 jam, dan 1 jam sebelum tenggat dan meminta penyiapan OAuth Google Kalender. [Keputusan pengingat reporter](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md)

Untuk keputusan editorial dan penonaktifan akses, dialog konfirmasi memakai Base UI dan animasi Motion dengan tema gradasi dashboard. Dialog konfirmasi dan pesan hasil memakai kartu bergaya fintech di tengah layar. Saat menunggu keputusan, [ikon dan cincin berdenyut berulang](docs/catatan/2026-12-08-dialog-konfirmasi.md#animasi-berulang-pada-ikon-konfirmasi). Selama penyimpanan, cincin pada ikon jam pasir berputar dan tindakan dikunci. [Ikon berhasil dan gagal berdenyut selama alert tampil](docs/catatan/2026-12-08-dialog-konfirmasi.md#denyut-ikon-alert-hasil). [Hitung mundur dimulai setelah ikon hasil muncul](docs/catatan/2026-12-08-dialog-konfirmasi.md#transisi-dari-menyimpan-ke-hasil). Garis tipis di bawah kartu menunjukkan sisa waktu dua detik sebelum alert hasil menutup otomatis, hijau untuk berhasil dan koral untuk gagal. Jika penyimpanan gagal, Widi dan anggota dapat membaca alasannya dan mencoba lagi dengan isian yang sama. Detail tugas memberi jarak antarbagian pada desktop dan HP. [Dialog konfirmasi dan detail tugas](docs/catatan/2026-12-08-dialog-konfirmasi.md)

Pemilih periode agenda, status tugas dan tab Liputan beralih dari penanda aktif statis ke indikator geser dan transisi sesuai arah pilihan. [Interaksi tab Ruang Redaksi](docs/catatan/2026-12-08-smooth-tabs.md)

Perubahan menu utama kini memakai transisi singkat pada konten tujuan. Tautan ke bagian Beranda tetap langsung menuju bagiannya. [Transisi antarmenu](docs/catatan/2026-12-08-smooth-tabs.md#transisi-antarmenu)

Di HP, pemunculan dan penutupan panel secara langsung diganti dengan geseran dari atau ke sisi kiri. Memilih tujuan tetap langsung membuka halaman. [Menu samping di HP](docs/catatan/2026-12-08-smooth-tabs.md#menu-samping-di-hp)

Pada menu desktop dan HP, garis aktif statis diganti dengan [penanda pilihan yang bergerak](docs/catatan/2026-12-08-smooth-tabs.md#penanda-pilihan-menu-samping). [Pemilih profil di header](docs/catatan/2026-12-08-smooth-tabs.md#pemilih-profil-di-header) menggunakan penanda yang senada dan memperlihatkan nama profil aktif di HP.

Komponen antarmuka memakai [shadcn/ui dan Tailwind CSS](docs/catatan/2026-12-03-komponen-shadcn.md), dengan ikon Lucide React dan tata letak sederhana yang mengikuti dashboard Studio.

[Periode agenda beranda](docs/catatan/2026-12-03-periode-agenda.md) mengikuti tanggal kerja atau tenggat. Review dan revisi di luar periode tetap dapat dibuka dari daftar terpisah.

Rancangan [navigasi tanggal agenda](concepts_brief.md) masuk tahap tinjauan. Rancangan memperluas pilihan periode berjalan ke periode lain dengan tanggal acuan yang tetap saat berganti tampilan. [Keputusan pengguna](docs/catatan/2026-12-03-periode-agenda.md)

Navigasi tanggal agenda kini diterapkan di beranda. Keputusan akhir bulan dan pembaruan implementasi tercatat di [periode agenda beranda](docs/catatan/2026-12-03-periode-agenda.md).

Antrean tugas Widi dan Tugas saya anggota memakai pemilih status bersegmen, periode di kepala kartu, dan baris dengan konteks liputan serta status yang menyesuaikan lebar. Tautan langsung membuka posisi kartu setelah agenda siap. [Perapian daftar tugas](docs/catatan/2026-12-07-peringatan-antrean-tugas.md)

Judul beranda menyapa profil aktif sesuai [jam lokal perangkat](docs/catatan/2026-12-03-sapaan-beranda.md).

Setelah menyetujui pratinjau, pengguna menetapkan [tema dashboard](docs/catatan/2026-12-07-tema-dashboard.md) sebagai tampilan bawaan untuk Widi dan anggota.

Tampilan Liputan Widi dan anggota mengikuti tema gradasi bawaan, dengan pemilih Usulan dan Proyek, baris usulan, serta formulir penugasan yang menyesuaikan lebar layar. [Tinjauan tata letak Liputan](docs/catatan/2026-12-07-rapikan-liputan.md)

Tanda “pj.” diganti dengan [logo Pandangan Jogja dari lampiran pengguna](docs/catatan/2026-12-08-logo-pandangan-jogja.md).

Tab browser Ruang Redaksi memakai [huruf P dari logo resmi Pandangan Jogja](docs/catatan/2026-12-08-logo-pandangan-jogja.md#favicon-ruang-redaksi) agar mudah dikenali pada ukuran kecil.

Logo resmi berpindah dari atas judul ke [bagian bawah navigasi desktop dan HP](docs/catatan/2026-12-08-logo-pandangan-jogja.md#posisi-logo-dalam-navigasi). Pada [halaman login dan Beranda Admin](docs/catatan/2026-12-08-logo-pandangan-jogja.md#posisi-logo-pada-login-dan-beranda-admin), logo diletakkan di bawah konten dengan perataan dan ukuran yang sama.

Pengguna menetapkan dashboard-tim.pandanganjogja.com di AWS EC2 dengan CloudPanel sebagai tujuan produksi Ruang Redaksi. Paket rilis memisahkan kode aplikasi dari data tim yang disimpan pada disk persisten. [Persiapan dan verifikasi produksi](docs/catatan/2026-12-09-kesiapan-produksi.md)

Mulai 9 Desember 2026, perubahan pada main ditujukan ke staging setelah tes dan build. Rilis produksi memerlukan persetujuan Naminaths. Lihat [keputusan CI dan staging](docs/catatan/2026-12-09-ci-staging.md).

Tugas naskah yang sudah disetujui kini otomatis selesai setelah seluruh produk tayang. Aturan ini menggantikan alur yang berhenti pada Naskah disetujui. Lihat [penyelesaian tugas setelah publikasi](docs/catatan/2026-12-09-status-tugas-terbit.md).

Domain produksi kini dikhususkan untuk ruang kerja tim. Uji alur memakai demo lokal atau staging. [Keputusan produksi tanpa demo](docs/catatan/2026-12-09-produksi-tanpa-demo.md)

Pada kartu masuk, keputusan 9 Desember menggantikan posisi logo di footer tanggal 8 Desember. Logo Pandangan Jogja berada di tengah, tepat di atas judul masuk. [Posisi logo pada kartu masuk](docs/catatan/2026-12-09-logo-login.md)

Halaman masuk kini diawali pilihan Dashboard Redaksi atau Dashboard Studio sebelum login Google masing-masing. [Pilihan dashboard](docs/catatan/2026-12-09-logo-login.md#pilih-dashboard)

Dashboard Studio menggunakan jalur /studio/ di domain bersama. Uji penerapan dilakukan di staging. [Keputusan alamat Studio](docs/catatan/2026-12-09-logo-login.md)

10 Desember 2026. Pengguna menyetujui portal Meja Kerja Pandangan Jogja untuk staging dan mengoreksi posisi ilustrasi pada pemilih di HP. Urutan yang disetujui adalah logo, ilustrasi, judul, lalu pilihan Redaksi dan Studio. [Portal Meja Kerja di staging](docs/catatan/2026-12-10-portal-meja-kerja-staging.md)

## Daftar sumber

Sidik isi berubah ketika isi sumber berubah. Daftar dan salinan di bawah dibuat ulang dari berkas yang tersedia; tanggal berkas bukan bukti persetujuan atau verifikasi.

| No. | Dokumen | SHA-256 (12 karakter) |
| --- | --- | --- |
| 1 | [AGENTS.md](AGENTS.md) | 885a5256d435 |
| 2 | [README.md](README.md) | 28095a3f6bbc |
| 3 | [docs/BUKU-BESAR.md](docs/BUKU-BESAR.md) | c6686808f9c6 |
| 4 | [docs/PRD-dashboard-tim-redaksi.md](docs/PRD-dashboard-tim-redaksi.md) | de834c8f4af1 |
| 5 | [docs/catatan/2026-11-30-halaman-liputan.md](docs/catatan/2026-11-30-halaman-liputan.md) | 333a2b08e98e |
| 6 | [docs/catatan/2026-11-30-kalender-terbit.md](docs/catatan/2026-11-30-kalender-terbit.md) | 3d11844b0654 |
| 7 | [docs/catatan/2026-11-30-laporan-mingguan.md](docs/catatan/2026-11-30-laporan-mingguan.md) | 8ef6f37a396d |
| 8 | [docs/catatan/2026-11-30-pengumpulan-hasil.md](docs/catatan/2026-11-30-pengumpulan-hasil.md) | 26752ca76ae3 |
| 9 | [docs/catatan/2026-11-30-penugasan-liputan.md](docs/catatan/2026-11-30-penugasan-liputan.md) | c6bafd612e2c |
| 10 | [docs/catatan/2026-11-30-publikasi-per-kanal.md](docs/catatan/2026-11-30-publikasi-per-kanal.md) | 7b78db6c4981 |
| 11 | [docs/catatan/2026-11-30-repository-ruang-redaksi.md](docs/catatan/2026-11-30-repository-ruang-redaksi.md) | d643d14e703f |
| 12 | [docs/catatan/2026-12-03-filter-laporan-mingguan.md](docs/catatan/2026-12-03-filter-laporan-mingguan.md) | e6a02ea973f7 |
| 13 | [docs/catatan/2026-12-03-komponen-shadcn.md](docs/catatan/2026-12-03-komponen-shadcn.md) | a7333c093548 |
| 14 | [docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md) | ea0449511c99 |
| 15 | [docs/catatan/2026-12-03-periode-agenda.md](docs/catatan/2026-12-03-periode-agenda.md) | a278b791daf8 |
| 16 | [docs/catatan/2026-12-03-sapaan-beranda.md](docs/catatan/2026-12-03-sapaan-beranda.md) | f9a0c6e3645a |
| 17 | [docs/catatan/2026-12-03-sidebar-desktop.md](docs/catatan/2026-12-03-sidebar-desktop.md) | e5184cd0c67d |
| 18 | [docs/catatan/2026-12-04-daftar-target-pekanan.md](docs/catatan/2026-12-04-daftar-target-pekanan.md) | c75a0838b47e |
| 19 | [docs/catatan/2026-12-04-tampilan-kalender-terbit.md](docs/catatan/2026-12-04-tampilan-kalender-terbit.md) | 9763098528e0 |
| 20 | [docs/catatan/2026-12-07-emoji-sapaan.md](docs/catatan/2026-12-07-emoji-sapaan.md) | 1dd6e46dc424 |
| 21 | [docs/catatan/2026-12-07-kartu-laporan-mingguan.md](docs/catatan/2026-12-07-kartu-laporan-mingguan.md) | 81a500cb6b88 |
| 22 | [docs/catatan/2026-12-07-peringatan-antrean-tugas.md](docs/catatan/2026-12-07-peringatan-antrean-tugas.md) | f8728b8fb1dd |
| 23 | [docs/catatan/2026-12-07-rapikan-beranda.md](docs/catatan/2026-12-07-rapikan-beranda.md) | 53c657600b15 |
| 24 | [docs/catatan/2026-12-07-rapikan-kalender-terbit.md](docs/catatan/2026-12-07-rapikan-kalender-terbit.md) | 6b4869c56302 |
| 25 | [docs/catatan/2026-12-07-rapikan-liputan.md](docs/catatan/2026-12-07-rapikan-liputan.md) | c2dc860d1c0a |
| 26 | [docs/catatan/2026-12-07-tema-dashboard.md](docs/catatan/2026-12-07-tema-dashboard.md) | 6182811ef5e7 |
| 27 | [docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md](docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md) | 6224ae4f82d1 |
| 28 | [docs/catatan/2026-12-08-beranda-admin.md](docs/catatan/2026-12-08-beranda-admin.md) | e18d0753f6cf |
| 29 | [docs/catatan/2026-12-08-dialog-konfirmasi.md](docs/catatan/2026-12-08-dialog-konfirmasi.md) | 7df26f9bb070 |
| 30 | [docs/catatan/2026-12-08-logo-kanal-publikasi.md](docs/catatan/2026-12-08-logo-kanal-publikasi.md) | 73c5c971632f |
| 31 | [docs/catatan/2026-12-08-logo-pandangan-jogja.md](docs/catatan/2026-12-08-logo-pandangan-jogja.md) | 520ace050cb0 |
| 32 | [docs/catatan/2026-12-08-panel-notifikasi.md](docs/catatan/2026-12-08-panel-notifikasi.md) | 253ba1d084a0 |
| 33 | [docs/catatan/2026-12-08-rancangan-editor-tiptap.md](docs/catatan/2026-12-08-rancangan-editor-tiptap.md) | 3c3341003f55 |
| 34 | [docs/catatan/2026-12-08-ruang-kerja-tim.md](docs/catatan/2026-12-08-ruang-kerja-tim.md) | 267608a3542f |
| 35 | [docs/catatan/2026-12-08-smooth-tabs.md](docs/catatan/2026-12-08-smooth-tabs.md) | c2128facc538 |
| 36 | [docs/catatan/2026-12-09-ci-staging.md](docs/catatan/2026-12-09-ci-staging.md) | a9f846a74fbf |
| 37 | [docs/catatan/2026-12-09-kesiapan-produksi.md](docs/catatan/2026-12-09-kesiapan-produksi.md) | 1ca83f10974c |
| 38 | [docs/catatan/2026-12-09-logo-login.md](docs/catatan/2026-12-09-logo-login.md) | 4df0e8bfdf4c |
| 39 | [docs/catatan/2026-12-09-produksi-tanpa-demo.md](docs/catatan/2026-12-09-produksi-tanpa-demo.md) | 82c53f6f6c0a |
| 40 | [docs/catatan/2026-12-09-status-tugas-terbit.md](docs/catatan/2026-12-09-status-tugas-terbit.md) | fce102443742 |
| 41 | [docs/catatan/2026-12-10-portal-meja-kerja-staging.md](docs/catatan/2026-12-10-portal-meja-kerja-staging.md) | 272a7cf1456d |
| 42 | [docs/catatan/arah-proyek.md](docs/catatan/arah-proyek.md) | 02396b84236f |
| 43 | [docs/concepts_brief.md](docs/concepts_brief.md) | b2da72becb3e |
| 44 | [docs/google-kalender-reporter.md](docs/google-kalender-reporter.md) | 71b5a7b90251 |
| 45 | [docs/produksi.md](docs/produksi.md) | b965bea763ef |
| 46 | [docs/staging.md](docs/staging.md) | 3a3cf27a9ddf |

## Arsip lengkap catatan

Buka lipatan tiap dokumen untuk membaca salinan lengkap. Isi dipertahankan sebagai teks Markdown agar kode dan tautan asli tidak berubah. Tautan relatif di dalam salinan mengikuti lokasi dokumen sumber; gunakan tautan dokumen asli untuk menavigasinya. Status lama tetap merupakan riwayat, bukan keputusan aktif.

### 1. AGENTS.md

Sumber: [buka dokumen asli](AGENTS.md). Sidik isi: 885a5256d435.

<details>
<summary>AGENTS.md</summary>

```markdown
<!-- codebase-memory-mcp:start -->
For structural codebase exploration, use the installed `codebase-memory` skill.
<!-- codebase-memory-mcp:end -->

## Runtime dan pengelola paket

- Gunakan Bun yang sudah dikonfigurasi pengguna sebagai runtime dan pengelola paket proyek ini. Jalankan skrip dengan `bun run <skrip>`, instal dependensi dengan `bun install`/`bun add`, dan jalankan paket sementara dengan `bunx`.
- Jangan memakai `npm`, `npx`, atau beralih ke pengelola paket lain secara otomatis. Jika `bun` tidak tersedia di PATH sesi agen, periksa instalasi Bun pengguna yang sudah ada dan gunakan executable tersebut; laporkan jika tetap tidak tersedia.
- Pertahankan lockfile Bun yang dipakai proyek. Jangan membuat atau memperbarui lockfile npm sebagai efek samping pekerjaan.

## Buku besar dan catatan pengguna

- Sebelum mengerjakan perubahan, baca `docs/catatan/arah-proyek.md` dan catatan sumber terkait. `BUKU-BESAR.md` adalah hasil gabungan dan pintu masuk riwayat; jangan menyunting hasil generator langsung.
- Pada setiap tugas dalam proyek ini, catat permintaan, koreksi, keputusan, alasan yang disampaikan, serta tindak lanjut pengguna ke `docs/catatan/YYYY-MM-DD-topik.md` menggunakan tanggal Asia/Jakarta. Gabungkan pembaruan topik/hari yang sama ke catatan tersebut. Jangan mengarang alasan yang belum disampaikan.
- Bedakan pernyataan pengguna dari usulan/analisis agen. Bedakan status permintaan, persetujuan, implementasi dan verifikasi. Jangan menganggap rencana sebagai fitur yang sudah tersedia.
- Jika keputusan mengubah arah, cakupan, prioritas, perilaku atau desain aktif, perbarui `docs/catatan/arah-proyek.md`. Beri rujukan ke catatan baru, sebutkan keputusan yang diganti, dan pertahankan riwayat koreksi.
- Simpan catatan baru dalam `.md` atau `.txt` di `docs/catatan/` agar otomatis menjadi sumber buku. Catatan lama tetap disimpan; buku adalah gabungan sumber saat ini, bukan pengganti riwayat Git.
- Catat hanya konteks yang relevan dengan proyek; jangan salin kredensial, token, password atau isi percakapan pribadi yang tidak terkait ke dokumentasi.
- Sebelum mengakhiri tugas yang menambah/mengubah catatan, jalankan `bun run notes:sync` lalu `bun run notes:check`. Jika gagal, laporkan kegagalannya, jangan menyatakan buku sudah sinkron.
- Pembaruan otomatis berkas bekerja saat `bun run dev` aktif dan saat `bun run build`. Di luar itu sinkronisasi dilakukan dengan perintah tadi. Aturan ini tidak memberi akses ke percakapan di luar proyek dan tidak mengotorisasi commit, push, atau deployment otomatis.
```

</details>

### 2. README.md

Sumber: [buka dokumen asli](README.md). Sidik isi: 28095a3f6bbc.

<details>
<summary>Ruang Redaksi</summary>

```markdown
# Ruang Redaksi

Dashboard kerja Tim Redaksi Pandangan Jogja. Ruang kerja bersama memakai login Google, persetujuan profil oleh pengelola, dan basis data di server. Demo dapat dibuka melalui `?mode=demo`. Jalankan `bun install --cwd apps/redaksi --frozen-lockfile`, lalu `bun run dev` dari akar repository. Pengujian tersedia melalui `bun run test` dan build melalui `bun run build`.

[Panduan aplikasi](apps/redaksi/README.md) · [PRD](docs/PRD-dashboard-tim-redaksi.md) · [Buku besar](BUKU-BESAR.md)

Untuk menyiapkan paket yang dapat dipasang di server, jalankan `bun run release`. Langkah pemasangan, pengaturan Google, pencadangan, dan pemulihan tersedia di [panduan produksi](docs/produksi.md).
```

</details>

### 3. docs/BUKU-BESAR.md

Sumber: [buka dokumen asli](docs/BUKU-BESAR.md). Sidik isi: c6686808f9c6.

<details>
<summary>Buku Besar Dashboard Pandangan Jogja</summary>

````markdown
# Buku Besar Dashboard Pandangan Jogja

Dokumen gabungan otomatis. Ringkasan arah disusun pada 16 November 2026 (Asia/Jakarta).

Buku ini menyatukan **31 dokumen sumber**. Bagian awal berisi arah dan keputusan; bagian akhir menyimpan isi lengkap seluruh sumber, termasuk riwayat yang sudah diganti.

Jangan mengedit hasil gabungan ini langsung. Ubah [arah proyek](docs/catatan/arah-proyek.md), tambahkan catatan di docs/catatan/, atau perbarui dokumen sumber, lalu jalankan bun run notes:sync. Saat bun run dev aktif, perubahan catatan digabung otomatis; bun run build juga melakukan sinkronisasi.

## Isi buku

- [Arah, keputusan, dan prioritas](#arah-keputusan-dan-prioritas)
- [Daftar sumber](#daftar-sumber)
- [Arsip lengkap catatan](#arsip-lengkap-catatan)

## Arah, keputusan, dan prioritas

# Arah Ruang Redaksi

Repository mandiri menggantikan checkout cabang manajerial-pj sebagai tempat pengembangan beranda Widi dan lima anggota. [Keputusan repository](docs/catatan/2026-11-30-repository-ruang-redaksi.md) · [PRD](docs/PRD-dashboard-tim-redaksi.md)

Pengguna memilih prioritas data bersama serta mengoreksi urutan pendaftaran. Semua pengguna masuk dahulu melalui Google, kemudian pengelola menetapkan profil dan hak akses mereka. Ruang kerja tim menggunakan data server dan pratinjau contoh dibuka terpisah. Penetapan alamat akun di awal digantikan dengan persetujuan sesudah login. [Keputusan dan verifikasi ruang kerja tim](docs/catatan/2026-12-08-ruang-kerja-tim.md)

Pengembangan berlanjut dari beranda ke pengajuan usulan, keputusan Widi dan proyek dari usulan yang disetujui. [Halaman Liputan](docs/catatan/2026-11-30-halaman-liputan.md)

Proyek yang telah disetujui dapat dilanjutkan ke penugasan Widi dan beranda anggota. [Penugasan proyek liputan](docs/catatan/2026-11-30-penugasan-liputan.md)

Setelah penugasan, anggota menyerahkan hasil dan Widi memeriksa tiap versi. [Pengumpulan hasil tugas](docs/catatan/2026-11-30-pengumpulan-hasil.md)

Setelah pemeriksaan naskah, Widi mengelola [publikasi per kanal](docs/catatan/2026-11-30-publikasi-per-kanal.md) dari detail tugas.

Produk per kanal dapat ditelusuri dari [Kalender terbit](docs/catatan/2026-11-30-kalender-terbit.md) ke tugas asal.

Perapian kartu Kalender terbit dilanjutkan dengan daftar produk di samping kalender pada layar lebar dan di bawah kalender pada layar sempit. Penanda tanggal serta status produk mengikuti tema gradasi Widi dan anggota. [Tinjauan tata letak Kalender terbit](docs/catatan/2026-12-07-rapikan-kalender-terbit.md)

Widi dapat meninjau pekerjaan dan produk divisi dalam [Laporan mingguan](docs/catatan/2026-11-30-laporan-mingguan.md).

Laporan mingguan memakai satu kartu untuk filter dan tombol serta satu kartu persegi panjang untuk judul dan daftar Tugas. Koreksi ini menggantikan susunan asimetris. Perapian halaman menyelaraskan ketiga tabel dan menempatkan formulir pengaturan di dalam kartu Target pekanan. [Perapian kartu Laporan mingguan](docs/catatan/2026-12-07-kartu-laporan-mingguan.md)

[Notifikasi dan pengingat reporter](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md) menghubungkan aktivitas tugas ke header dan tenggat reporter ke Google Kalender.

Untuk penugasan reporter, pengguna mengganti jeda awal 30 menit dengan pengingat 24 jam, 12 jam, dan 1 jam sebelum tenggat dan meminta penyiapan OAuth Google Kalender. [Keputusan pengingat reporter](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md)

Untuk keputusan editorial dan penonaktifan akses, dialog konfirmasi memakai Base UI dan animasi Motion dengan tema gradasi dashboard. [Dialog konfirmasi](docs/catatan/2026-12-08-dialog-konfirmasi.md)

Komponen antarmuka memakai [shadcn/ui dan Tailwind CSS](docs/catatan/2026-12-03-komponen-shadcn.md), dengan ikon Lucide React dan tata letak sederhana yang mengikuti dashboard Studio.

[Periode agenda beranda](docs/catatan/2026-12-03-periode-agenda.md) mengikuti tanggal kerja atau tenggat. Review dan revisi di luar periode tetap dapat dibuka dari daftar terpisah.

Rancangan [navigasi tanggal agenda](concepts_brief.md) masuk tahap tinjauan. Rancangan memperluas pilihan periode berjalan ke periode lain dengan tanggal acuan yang tetap saat berganti tampilan. [Keputusan pengguna](docs/catatan/2026-12-03-periode-agenda.md)

Navigasi tanggal agenda kini diterapkan di beranda. Keputusan akhir bulan dan pembaruan implementasi tercatat di [periode agenda beranda](docs/catatan/2026-12-03-periode-agenda.md).

Antrean tugas Widi dan Tugas saya anggota memakai pemilih status bersegmen, periode di kepala kartu, dan baris dengan konteks liputan serta status yang menyesuaikan lebar. Tautan langsung membuka posisi kartu setelah agenda siap. [Perapian daftar tugas](docs/catatan/2026-12-07-peringatan-antrean-tugas.md)

Judul beranda menyapa profil aktif sesuai [jam lokal perangkat](docs/catatan/2026-12-03-sapaan-beranda.md).

Setelah menyetujui pratinjau, pengguna menetapkan [tema dashboard](docs/catatan/2026-12-07-tema-dashboard.md) sebagai tampilan bawaan untuk Widi dan anggota.

Tampilan Liputan Widi dan anggota mengikuti tema gradasi bawaan, dengan pemilih Usulan dan Proyek, baris usulan, serta formulir penugasan yang menyesuaikan lebar layar. [Tinjauan tata letak Liputan](docs/catatan/2026-12-07-rapikan-liputan.md)

## Daftar sumber

Sidik isi berubah ketika isi sumber berubah. Daftar dan salinan di bawah dibuat ulang dari berkas yang tersedia; tanggal berkas bukan bukti persetujuan atau verifikasi.

| No. | Dokumen | SHA-256 (12 karakter) |
| --- | --- | --- |
| 1 | [AGENTS.md](AGENTS.md) | 885a5256d435 |
| 2 | [README.md](README.md) | 86c098feaa0d |
| 3 | [concepts_brief.md](concepts_brief.md) | b2da72becb3e |
| 4 | [docs/PRD-dashboard-tim-redaksi.md](docs/PRD-dashboard-tim-redaksi.md) | a6d11d50afeb |
| 5 | [docs/catatan/2026-11-30-halaman-liputan.md](docs/catatan/2026-11-30-halaman-liputan.md) | 333a2b08e98e |
| 6 | [docs/catatan/2026-11-30-kalender-terbit.md](docs/catatan/2026-11-30-kalender-terbit.md) | 3d11844b0654 |
| 7 | [docs/catatan/2026-11-30-laporan-mingguan.md](docs/catatan/2026-11-30-laporan-mingguan.md) | 8ef6f37a396d |
| 8 | [docs/catatan/2026-11-30-pengumpulan-hasil.md](docs/catatan/2026-11-30-pengumpulan-hasil.md) | 26752ca76ae3 |
| 9 | [docs/catatan/2026-11-30-penugasan-liputan.md](docs/catatan/2026-11-30-penugasan-liputan.md) | c6bafd612e2c |
| 10 | [docs/catatan/2026-11-30-publikasi-per-kanal.md](docs/catatan/2026-11-30-publikasi-per-kanal.md) | 7b78db6c4981 |
| 11 | [docs/catatan/2026-11-30-repository-ruang-redaksi.md](docs/catatan/2026-11-30-repository-ruang-redaksi.md) | d643d14e703f |
| 12 | [docs/catatan/2026-12-03-filter-laporan-mingguan.md](docs/catatan/2026-12-03-filter-laporan-mingguan.md) | e6a02ea973f7 |
| 13 | [docs/catatan/2026-12-03-komponen-shadcn.md](docs/catatan/2026-12-03-komponen-shadcn.md) | a7333c093548 |
| 14 | [docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md) | ea0449511c99 |
| 15 | [docs/catatan/2026-12-03-periode-agenda.md](docs/catatan/2026-12-03-periode-agenda.md) | a278b791daf8 |
| 16 | [docs/catatan/2026-12-03-sapaan-beranda.md](docs/catatan/2026-12-03-sapaan-beranda.md) | f9a0c6e3645a |
| 17 | [docs/catatan/2026-12-03-sidebar-desktop.md](docs/catatan/2026-12-03-sidebar-desktop.md) | e5184cd0c67d |
| 18 | [docs/catatan/2026-12-04-daftar-target-pekanan.md](docs/catatan/2026-12-04-daftar-target-pekanan.md) | c75a0838b47e |
| 19 | [docs/catatan/2026-12-04-tampilan-kalender-terbit.md](docs/catatan/2026-12-04-tampilan-kalender-terbit.md) | 9763098528e0 |
| 20 | [docs/catatan/2026-12-07-emoji-sapaan.md](docs/catatan/2026-12-07-emoji-sapaan.md) | 1dd6e46dc424 |
| 21 | [docs/catatan/2026-12-07-kartu-laporan-mingguan.md](docs/catatan/2026-12-07-kartu-laporan-mingguan.md) | 81a500cb6b88 |
| 22 | [docs/catatan/2026-12-07-peringatan-antrean-tugas.md](docs/catatan/2026-12-07-peringatan-antrean-tugas.md) | f8728b8fb1dd |
| 23 | [docs/catatan/2026-12-07-rapikan-beranda.md](docs/catatan/2026-12-07-rapikan-beranda.md) | 53c657600b15 |
| 24 | [docs/catatan/2026-12-07-rapikan-kalender-terbit.md](docs/catatan/2026-12-07-rapikan-kalender-terbit.md) | 6b4869c56302 |
| 25 | [docs/catatan/2026-12-07-rapikan-liputan.md](docs/catatan/2026-12-07-rapikan-liputan.md) | c2dc860d1c0a |
| 26 | [docs/catatan/2026-12-07-tema-dashboard.md](docs/catatan/2026-12-07-tema-dashboard.md) | 6182811ef5e7 |
| 27 | [docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md](docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md) | 6224ae4f82d1 |
| 28 | [docs/catatan/2026-12-08-dialog-konfirmasi.md](docs/catatan/2026-12-08-dialog-konfirmasi.md) | f79dc19c5710 |
| 29 | [docs/catatan/2026-12-08-ruang-kerja-tim.md](docs/catatan/2026-12-08-ruang-kerja-tim.md) | 972a0312e5a5 |
| 30 | [docs/catatan/arah-proyek.md](docs/catatan/arah-proyek.md) | 2f97c4229bba |
| 31 | [docs/google-kalender-reporter.md](docs/google-kalender-reporter.md) | 71b5a7b90251 |

## Arsip lengkap catatan

Buka lipatan tiap dokumen untuk membaca salinan lengkap. Isi dipertahankan sebagai teks Markdown agar kode dan tautan asli tidak berubah. Tautan relatif di dalam salinan mengikuti lokasi dokumen sumber; gunakan tautan dokumen asli untuk menavigasinya. Status lama tetap merupakan riwayat, bukan keputusan aktif.

### 1. AGENTS.md

Sumber: [buka dokumen asli](AGENTS.md). Sidik isi: 885a5256d435.

<details>
<summary>AGENTS.md</summary>

```markdown
<!-- codebase-memory-mcp:start -->
For structural codebase exploration, use the installed `codebase-memory` skill.
<!-- codebase-memory-mcp:end -->

## Runtime dan pengelola paket

- Gunakan Bun yang sudah dikonfigurasi pengguna sebagai runtime dan pengelola paket proyek ini. Jalankan skrip dengan `bun run <skrip>`, instal dependensi dengan `bun install`/`bun add`, dan jalankan paket sementara dengan `bunx`.
- Jangan memakai `npm`, `npx`, atau beralih ke pengelola paket lain secara otomatis. Jika `bun` tidak tersedia di PATH sesi agen, periksa instalasi Bun pengguna yang sudah ada dan gunakan executable tersebut; laporkan jika tetap tidak tersedia.
- Pertahankan lockfile Bun yang dipakai proyek. Jangan membuat atau memperbarui lockfile npm sebagai efek samping pekerjaan.

## Buku besar dan catatan pengguna

- Sebelum mengerjakan perubahan, baca `docs/catatan/arah-proyek.md` dan catatan sumber terkait. `BUKU-BESAR.md` adalah hasil gabungan dan pintu masuk riwayat; jangan menyunting hasil generator langsung.
- Pada setiap tugas dalam proyek ini, catat permintaan, koreksi, keputusan, alasan yang disampaikan, serta tindak lanjut pengguna ke `docs/catatan/YYYY-MM-DD-topik.md` menggunakan tanggal Asia/Jakarta. Gabungkan pembaruan topik/hari yang sama ke catatan tersebut. Jangan mengarang alasan yang belum disampaikan.
- Bedakan pernyataan pengguna dari usulan/analisis agen. Bedakan status permintaan, persetujuan, implementasi dan verifikasi. Jangan menganggap rencana sebagai fitur yang sudah tersedia.
- Jika keputusan mengubah arah, cakupan, prioritas, perilaku atau desain aktif, perbarui `docs/catatan/arah-proyek.md`. Beri rujukan ke catatan baru, sebutkan keputusan yang diganti, dan pertahankan riwayat koreksi.
- Simpan catatan baru dalam `.md` atau `.txt` di `docs/catatan/` agar otomatis menjadi sumber buku. Catatan lama tetap disimpan; buku adalah gabungan sumber saat ini, bukan pengganti riwayat Git.
- Catat hanya konteks yang relevan dengan proyek; jangan salin kredensial, token, password atau isi percakapan pribadi yang tidak terkait ke dokumentasi.
- Sebelum mengakhiri tugas yang menambah/mengubah catatan, jalankan `bun run notes:sync` lalu `bun run notes:check`. Jika gagal, laporkan kegagalannya, jangan menyatakan buku sudah sinkron.
- Pembaruan otomatis berkas bekerja saat `bun run dev` aktif dan saat `bun run build`. Di luar itu sinkronisasi dilakukan dengan perintah tadi. Aturan ini tidak memberi akses ke percakapan di luar proyek dan tidak mengotorisasi commit, push, atau deployment otomatis.
```

</details>

### 2. README.md

Sumber: [buka dokumen asli](README.md). Sidik isi: 86c098feaa0d.

<details>
<summary>Ruang Redaksi</summary>

```markdown
# Ruang Redaksi

Dashboard kerja Tim Redaksi Pandangan Jogja. Ruang kerja bersama memakai login Google, persetujuan profil oleh pengelola, dan basis data di server. Demo dapat dibuka melalui `?mode=demo`. Jalankan `bun install --cwd apps/redaksi --frozen-lockfile`, lalu `bun run dev` dari akar repository. Pengujian tersedia melalui `bun run test` dan build melalui `bun run build`.

[Panduan aplikasi](apps/redaksi/README.md) · [PRD](docs/PRD-dashboard-tim-redaksi.md) · [Buku besar](BUKU-BESAR.md)
```

</details>

### 3. concepts_brief.md

Sumber: [buka dokumen asli](concepts_brief.md). Sidik isi: b2da72becb3e.

<details>
<summary>Browse the home agenda by date</summary>

```markdown
# Browse the home agenda by date

**Author** Rhaichan Rasyid  
**Date** 2026-12-03  
**Status** Reviewed. The author approved the short-month rule and requested implementation.

## Overview

Widi and team members can browse their home agenda one day, week or month at a time. A selected date determines which period is shown. Switching views keeps that date. Previous and Next move one period at a time. Return to current period uses today's date in Jakarta and keeps the current view.

## Goals and boundaries

Show each accessible task once when its deadline or a scheduled work date falls within the selected dates. Weeks run Monday through Sunday, inclusive. Use the latest task status, even when viewing past dates. For example, a Tuesday assignment approved on Thursday appears approved when Tuesday is opened again. A member browsing last Tuesday who switches to Week sees the week containing that Tuesday; switching to Month shows its calendar month. This request concerns the home agenda of Ruang Redaksi.

## Analysis

Six independent reviewers examined the design, existing code, purpose, clarity, implementation steps and document structure. They found three points that affect what people will see.

- Browsing Tuesday must not make the app behave as if today were Tuesday. The app currently uses the real Jakarta date to load its daily sample workspace and label overdue work. Keep that date for reading and updating tasks. Use the selected date only to filter the home agenda. Access checks still use the active profile.
- Some months have no 29th, 30th or 31st. Approved rule for Month navigation: remember the preferred day and use the last available day in a shorter month. January 31 → February 28 → March 31 in 2027. If the user goes straight back from February, restore January 31. Switching to Day while in February shows February 28. February 2028 ends on the 29th.
- A task can match through both its deadline and several work dates. Count it once in the agenda and show it once in its queue. A priority or deadline panel can still link to it. An empty period should show its dates and keep the navigation available. While project records are loading, or if loading fails, avoid claiming that the period is empty.

## Alternatives weighed

The user chose current status when browsing earlier dates. Reconstructing status from the selected day would give a different answer for the Tuesday task approved on Thursday. Resetting to the present on every view change would lose the Tuesday that the user chose. For short months, moving permanently to the 28th is simpler, but returning to January would lose the original 31st. The review recommends remembering that original day for consecutive month steps.

## Decisions and checks before implementation

1. Open on the current Jakarta day. Label the views Hari, Pekan and Bulan. Show the actual date or range next to Previous, Next and Return to current period. Keep the active view when returning.
2. Reuse the existing date-range and task-access functions. Keep the browsing date separate from the real date used by notifications, reporting, Google Calendar and task updates. No additional service or stored copy of the agenda is needed for this design.
3. Check switching from a Tuesday to its Monday–Sunday week across a year boundary, then to the month containing that Tuesday. Check both ordinary and leap-year February and navigation out of an empty month.
4. Test with a persistent project assignment that was scheduled Tuesday and approved Thursday. From Tuesday's agenda verify its latest decision and task detail. Check a deadline-only task, a work-date-only match and overlapping dates. Verify Widi's team view and a member's own and shared tasks on desktop and mobile.
5. The author approved using the last available day of a shorter month and restoring the preferred day when available.
```

</details>

### 4. docs/PRD-dashboard-tim-redaksi.md

Sumber: [buka dokumen asli](docs/PRD-dashboard-tim-redaksi.md). Sidik isi: a6d11d50afeb.

<details>
<summary>PRD · Dashboard Tim Redaksi Pandangan Jogja</summary>

```markdown
# PRD · Dashboard Tim Redaksi Pandangan Jogja

**Versi 1.1 · 8 Desember 2026.** Revisi atas rancangan 30 November menyelaraskan alur masuk dengan [keputusan akses tim](catatan/2026-12-08-ruang-kerja-tim.md).

**Keputusan pengguna.** Dashboard Tim Redaksi akan dirancang dan dibangun dari nol di branch baru. Pengguna menginginkan tampilan yang bersih dan sederhana seperti dashboard Tim Studio, serta aplikasi yang dapat berjalan mandiri dari Redaksi lama. Dokumen ini menjabarkan usulan cakupan versi pertama, perilaku produk dan cara mengujinya. Implementasi serta rilis merupakan tahap berikutnya.

## 1. Masalah dan hasil yang dituju

Reporter lapangan perlu mengetahui tugas berikutnya, melaporkan hambatan dan menyerahkan hasil dari ponsel. Jurnalis multiplatform perlu menelusuri bahan liputan, revisi naskah dan produk untuk tiap kanal pada penugasannya. Kepala Divisi perlu menemukan keputusan yang menunggu, membantu anggota yang terhambat dan memastikan setiap produk tercatat saat tayang. Ketiganya bekerja dari catatan liputan yang sama agar laporan mingguan dapat disusun dari pekerjaan yang sudah dicatat.

**Satuan keberhasilan MVP adalah satu liputan dari penugasan sampai rekap.** Contoh yang dipakai sepanjang perancangan adalah liputan pasar tradisional yang menghasilkan artikel Website dan video Instagram. Kepala harus bisa menjelaskan siapa yang mengerjakan liputan, versi mana yang mendapat persetujuan dan produk mana yang sudah terbit, meskipun tanggal tayang keduanya berbeda.

## 2. Arti “dibangun dari nol”

| Bagian | Persyaratan untuk aplikasi baru |
| --- | --- |
| Kode dan antarmuka | Branch baru memiliki titik masuk aplikasi, komponen, navigasi, gaya dan implementasi aturan editorial sendiri. Studio menjadi referensi visual. Setiap pustaka umum yang dipilih dideklarasikan sebagai dependensi aplikasi baru. |
| Layanan dan data | Aplikasi memiliki antarmuka layanan, skema penyimpanan, inisialisasi data kosong dan konfigurasi sendiri. Semua alur MVP berjalan tanpa mengimpor modul Redaksi lama, memanggil API lamanya, membaca basis data lamanya atau mengambil data dari penyimpanan browser lama. |
| Identitas dan portal | Pengguna masuk terlebih dahulu dengan Google. Akun baru menunggu persetujuan tanpa akses ke data kerja. Pengelola memilih akun yang sudah masuk dan menetapkan profil timnya. Keanggotaan, peran dan sesi diperiksa oleh aplikasi baru. Redaksi dan Studio memiliki sesi dan penyimpanan masing-masing. Portal pemilih tim dapat menaut ke alamat masuk Redaksi baru saat siap. |
| Menjalankan dan menguji | Instalasi, pengujian dan build menggunakan Bun serta lockfile Bun. Tim dapat menyiapkan admin pertama, anggota dan data contoh melalui prosedur aplikasi baru di lingkungan kosong. Pemeriksaan kemandirian ada pada uji 1 di bawah. |

Pemilihan framework, basis data dan struktur folder berada pada tahap desain teknis. Riwayat Git boleh berada di repository yang sama. Pemindahan akun atau arsip liputan lama, bila dibutuhkan, mempunyai keputusan dan proses tersendiri sebelum pergantian layanan.

## 3. Tim Redaksi dan hak akses

**Susunan tim yang ditetapkan pengguna**

| Anggota | Jabatan redaksi |
| --- | --- |
| Widi | Penanggung jawab divisi / Kepala Divisi |
| Nayu | Jurnalis multiplatform |
| Nuha | Jurnalis multiplatform |
| Aski | Jurnalis multiplatform |
| Resti | Reporter lapangan |
| Gigih | Reporter lapangan |

Tampilkan jabatan tersebut di direktori tim dan pemilih pelaksana agar Widi dapat membedakan penugasan. Untuk MVP, usulan akses dasar bagi kedua jabatan pelaksana mengikuti kepemilikan tugas dan pemberian akses per tugas. Kewenangan khusus untuk jabatan tertentu dapat ditambahkan jika alur redaksi memerlukannya. Nama dan jabatan merupakan data keanggotaan yang dapat diperbarui. Akun dan izin dikaitkan dengan identitas terdaftar.

**Hak dalam alur kerja**

| Pengguna | Pekerjaan yang diizinkan | Batas akses |
| --- | --- | --- |
| **Jurnalis multiplatform / reporter lapangan** | Ajukan liputan. Pada tugas miliknya, perbarui progres, laporkan hambatan, kirim bukti, tulis versi naskah, bagikan tugas dan kelola catatan narasumber. | Lihat tugas yang ditugaskan atau dibagikan kepadanya. Hak pelaksana berlaku untuk anggota yang ditunjuk pada tugas tersebut. |
| **Rekan penerima akses** | Baca tugas yang dibagikan, komentari tugas atau versi naskah, tandai selesai, atau buka kembali dengan alasan. | Hak ini berlaku per tugas. Progres, bukti, naskah, daftar penerima dan catatan narasumber dikelola oleh pelaksana atau Kepala divisi tugas. |
| **Penanggung jawab divisi / Kepala Divisi (Widi)** | Putuskan usulan, bagi pekerjaan, atur pelaksana dan jadwal, periksa bukti/naskah, catat publikasi, kelola target dan staf di divisinya. | Dapat membaca tugas serta rekap divisi lain dalam organisasi. Hak mengubah data dan membaca catatan narasumber terbatas pada divisinya. ACC naskah mensyaratkan pemeriksa berbeda dari pelaksana tugas dan penulis versi. |
| **Admin kantor** (pengelola teknis, penunjukan terpisah) | Buat atau ubah nama divisi, tunjuk Kepala, setujui profil editorial sesudah pemilik akun masuk dengan Google dan kelola status keanggotaan. | Peran administratif tidak memberikan hak ACC editorial atau akses ke catatan narasumber. |

Izin diperiksa oleh layanan pada setiap pembacaan dan perubahan. Beranda, pencarian, foto sumber, kalender, notifikasi, tautan langsung dan ekspor mengikuti izin yang sama. Hanya pelaksana tugas dan Kepala divisinya yang dapat membaca atau menyunting catatan narasumber terbatas.

## 4. Ruang kerja MVP

| Layar | Isi dan tindakan yang harus didukung |
| --- | --- |
| **Beranda** | Kepala melihat keputusan paling mendesak beserta tindakan untuk membukanya, lalu hambatan dan tenggat tim. Staf melihat satu tugas berikutnya dengan urutan prioritas revisi, terlambat, jatuh tempo hari ini, lalu tenggat terdekat. Tugas yang dibagikan terlihat di daftar tersendiri. Pilihan Hari ini, Pekan ini dan Bulan ini memakai waktu WIB. |
| **Liputan** | Tab **Usulan** memuat judul, alasan, pengusul, keputusan dan catatan Kepala. Tab **Proyek** menampilkan liputan, tugas yang dapat dilihat pengguna, PIC dan jumlah produk terbit dari jumlah yang direncanakan. Bila ada foto dari bukti reporter yang boleh diakses, buka sumber aslinya dari kartu. Kepala juga bisa membuat proyek langsung dari hasil rapat atau penugasan mendadak. |
| **Tugas** | Sediakan daftar dan pilihan Kanban untuk pekerjaan yang sama. Setiap baris memuat judul, PIC, tenggat, status dan tanda *Butuh bantuan* bila aktif. Dari detail, pengguna berwenang dapat mengatur alokasi, memperbarui progres, mengirim atau memeriksa bukti, berbagi akses, berkomentar, membuka versi naskah dan mengelola produk per kanal. |
| **Kalender terbit** | Pilih bulan atau tanggal untuk melihat produk dan kanalnya. Produk terjadwal memakai tanggal target, produk terbit menampilkan tanggal aktual. Pengguna dapat kembali ke tugas asal. Kepala dapat mengubah jadwal dan mencatat publikasi. |
| **Laporan** | Pilih rentang tanggal, cari berdasarkan judul, pelaksana atau liputan, saring status, buka tugas asal dan unduh CSV. Sajikan status pengerjaan, pemeriksaan hasil dan hambatan. Tampilkan target pekanan, satuan, angka target dan catatan capaian divisi. |

Dari header, pengguna dapat membuka notifikasi penugasan, berbagi, komentar, hambatan, tenggat lewat, pemeriksaan, revisi, pembukaan kembali dan terbit. Setiap pesan memiliki keadaan dibaca/belum dibaca dan tujuan yang diperiksa kembali saat dibuka. Pengelolaan divisi, pendaftaran staf dan penonaktifan anggota tersedia sesuai peran. Tugas aktif milik anggota yang dinonaktifkan ditandai untuk dialihkan.

## 5. Alur kerja dan aturan produk

**Usulan dan penugasan.** Jurnalis multiplatform, reporter lapangan atau Kepala mengajukan judul dan alasan. Kepala menyetujui atau menolak dengan catatan. Persetujuan menghasilkan tepat satu proyek yang tertaut ke usulan, termasuk ketika tindakan terkirim ulang. Kepala juga dapat membuat proyek langsung. Proyek yang belum memiliki tugas menampilkan tindakan *Buat penugasan*. Selanjutnya Kepala dapat menambahkan beberapa tugas ke proyek, masing-masing dengan satu pelaksana, hasil yang diminta dan tenggat. Satu tugas boleh dialokasikan ke beberapa tanggal. Perubahan PIC atau tenggat menyimpan alasan, pelaku dan waktu.

**Pekerjaan lapangan.** Pelaksana dapat memulai tugas, mencatat progres, meminta bantuan dan menyerahkan hasil berulang kali. Tiap kiriman menyimpan ringkasan dan satu tautan HTTPS opsional. Kepala dapat menerima hasil atau meminta perbaikan. Pemberian akses hanya kepada staf aktif sedivisi dan dapat dicabut per tugas. Komentar dapat ditujukan ke tugas atau ke versi naskah tertentu. Pembukaan kembali tugas memerlukan alasan yang tersimpan di riwayat.

**Empat keputusan yang harus bisa dibedakan di layar.**

| Kejadian | Dampak pada pekerjaan |
| --- | --- |
| **Tugas selesai** | Pelaksana, Kepala atau rekan penerima akses mencatat pekerjaan selesai. Hambatan dan riwayat pengerjaan sebelumnya tetap dapat ditelusuri. |
| **Bukti diterima** | Kepala mencatat hasil pemeriksaan terhadap kiriman tertentu. Reporter dapat membuka catatan perbaikan dan mengirim hasil berikutnya. |
| **Naskah disetujui (ACC)** | Pelaksana atau Kepala menyimpan naskah berformat sebagai versi. Versi terbaru dapat dikirim untuk diperiksa. Kepala yang memenuhi syarat memberi ACC atau meminta revisi dengan catatan. Versi lama, komentar dan keputusannya tetap terbaca. Versi baru memerlukan pemeriksaan baru. |
| **Produk terbit** | Setelah tayang di kanal, Kepala mencatat tanggal aktual dan URL HTTPS pada produk bersangkutan. Agenda mencatat publikasi yang telah dilakukan tim. |

**Publikasi per kanal.** Satu tugas dapat menghasilkan beberapa produk di Website, Kumparan, Instagram, TikTok dan Threads. Tiap produk menyimpan judul, format, kanal, versi naskah dan tanggal target. Produk boleh dijadwalkan sebelum ACC. Produk berstatus *Siap terbit* ketika merujuk ke versi terbaru yang disetujui. Untuk mencatat *Terbit*, versi itu harus masih berlaku, URL harus tersedia, dan tanggal aktual paling lambat hari ini WIB. Produk yang sudah tayang menyimpan versi, tanggal dan URL yang dipakai saat tayang. Perubahan pada produk lain tidak mengubah riwayat tersebut.

**Rekap.** Sebuah tugas masuk laporan bila tenggat atau salah satu alokasi kerjanya jatuh dalam rentang tanggal yang dipilih, termasuk kedua tanggal batas. Hitung satu baris per tugas. Kolom status menampilkan kondisi saat laporan dibuka. CSV mengikuti izin, rentang, pencarian, dan filter yang tampil di daftar. Jumlah produk terbit dihitung per produk berdasarkan tanggal terbit aktual. Pekan kerja pada agenda dihitung Senin–Minggu dalam zona Asia/Jakarta.

## 6. Arahan desain

- **Beranda Kepala** menonjolkan satu keputusan nyata, misalnya “Periksa naskah liputan pasar · versi 2”. Di bawahnya tampil antrean Aktif/Review dengan jumlah, nama pelaksana dan tenggat. Informasi pendukung muncul setelah daftar yang membutuhkan tindakan.
- **Beranda anggota** menempatkan tugas berikutnya dan tombol untuk membukanya di awal layar ponsel. Saat Resti bertugas di lapangan, tindakan yang ia perlukan bisa berupa *Laporkan hambatan* atau *Kirim bukti*. Saat Nayu menangani naskah, tindakan berikutnya bisa berupa *Kirim revisi*. Pilih tindakan berdasarkan tugas dan tahap pekerjaan anggota.
- **Acuan Studio** diterapkan lewat navigasi berikon dan berlabel, tipografi dengan hierarki yang jelas, permukaan putih, garis pemisah tipis dan aksen ungu untuk pilihan aktif. Pada desktop, pekerjaan utama dapat berdampingan dengan tenggat dan hambatan. Pada ponsel, urutkan dalam satu kolom. Foto liputan memakai sisi kiri kartu pada layar lebar dan bagian atas pada ponsel.
- **Keadaan yang perlu dirancang** mencakup hari tanpa tugas, usulan menunggu keputusan, produk terjadwal tanpa ACC, foto gagal dimuat, pengiriman gagal dan akses dicabut. Tampilkan konfirmasi setelah data tersimpan, pertahankan isian saat gagal, dan sediakan tindakan lewat tombol atau formulir bagi pengguna keyboard dan layar sentuh.

## 7. Skenario penerimaan

**Contoh penugasan untuk pengujian.** Widi menyetujui liputan pasar. Resti mendapat tugas wawancara dan berbagi akses ke tugas itu dengan Nayu. Nayu mendapat tugas kedua untuk menyiapkan naskah dan bahan publikasi Website serta Instagram. Ia bisa membuka bahan yang dibagikan Resti dan mengirim naskahnya sendiri untuk diperiksa Widi. Contoh ini dapat dijalankan dengan akun sintetis dari tiga jabatan dan data liputan rekaan.

| Uji | Kondisi dan hasil yang diharapkan |
| --- | --- |
| **1 · Kemandirian** | Dari checkout bersih branch baru, siapkan lingkungan uji dengan sumber aplikasi baru, konfigurasi sendiri dan penyimpanan kosong. Direktori aplikasi Redaksi lama serta layanan Redaksi lama dan Studio tidak tersedia di lingkungan itu. Instalasi, build dan pengujian melalui Bun berhasil. Buka alamat Redaksi langsung. Reporter dan Kepala memakai akun uji baru dalam dua sesi untuk menyelesaikan alur usulan sampai publikasi dan laporan. Setelah muat ulang, hasil keduanya tetap tersedia. |
| **2 · Akses dan pembagian tugas** | Pengguna baru berhasil masuk melalui Google dan melihat status menunggu. Permintaan data kerja dari akun itu ditolak. Sesudah pengelola menetapkan profilnya, anggota dapat membuka ruang kerja sesuai peran. Kepala membuat liputan langsung dari rapat dan menugaskan reporter. Tugas muncul di beranda reporter. Saat keanggotaan reporter dinonaktifkan, akses berhenti dan tugas aktif muncul untuk dialihkan. |
| **3 · Usulan dan hambatan** | Persetujuan yang terkirim dua kali menghasilkan satu proyek. Usulan yang ditolak menyimpan catatan Kepala. Dari ponsel reporter menandai hambatan pada tugas liputan. Kepala dapat membuka tugas yang sama dari beranda dan melihat penjelasannya. |
| **4 · Akses rekan** | Rekan yang diberi akses dapat berkomentar dan membuka kembali tugas selesai dengan alasan. Ia tidak dapat membaca catatan narasumber atau mengubah naskah. Setelah akses dicabut, tautan langsung dan notifikasi lama tidak lagi membuka isi tugas. |
| **5 · Pemeriksaan** | Reporter mengirim bukti dan versi pertama naskah. Kepala menerima bukti, tetapi meminta revisi naskah. Keduanya terlihat sebagai keputusan tersendiri. Kepala yang menjadi pelaksana atau penulis versi tidak dapat memberi ACC atas versi tersebut. Kepala yang memenuhi syarat dapat menyetujui versi kedua. |
| **6 · Dua kanal, dua hasil** | Kepala menjadwalkan artikel Website dan video Instagram dari versi kedua sebelum ACC. Keduanya menjadi *Siap terbit* setelah versi itu disetujui. Kepala mencatat artikel tayang. Video tetap *Siap terbit*. Saat versi ketiga disimpan, video kembali *Terjadwal* sampai ditautkan ke versi ketiga yang mendapat ACC. Artikel tetap menunjukkan versi kedua, tanggal aktual dan tautan aslinya. Pencatatan tayang ditolak untuk versi yang belum disetujui, URL kosong atau tanggal masa depan. |
| **7 · Laporan mingguan** | Tugas dengan alokasi Senin dan Selasa serta tenggat Rabu menghasilkan satu baris dalam laporan pekan itu. Setelah Kepala menyaring status dan mencari nama reporter, daftar dan CSV memuat tugas yang sama. Baris laporan membuka tugas asal. |
| **8 · Susunan tim dan lingkup pekerjaan** | Direktori menampilkan enam anggota dengan jabatan pada bagian 3. Dalam contoh di atas, Nayu dapat menyunting naskah pada tugas miliknya dan hanya memiliki hak rekan pada tugas wawancara Resti. Nuha, Aski dan Gigih baru memperoleh akses ke salah satu tugas itu jika ditugaskan atau menerima akses. |

## 8. Prioritas sesudah alur inti

| Kelompok | Posisi dalam perancangan |
| --- | --- |
| **Pendalaman fitur yang pernah tersedia** | Perencana mingguan seret-lepas, pengelompokan jenis liputan, beberapa tautan bukti per kiriman, modul rapat dan tindak lanjut, serta personalisasi profil dapat diprioritaskan setelah skenario MVP terpenuhi. Versi pertama sudah dapat mencatat keputusan rapat sebagai penugasan. |
| **Gagasan pengembangan** | Penyuntingan serentak, chat langsung, Gantt, transkrip wawancara, KPI historis dan peran Manager di atas Kepala Divisi membutuhkan keputusan produk tersendiri. |
| **Keputusan saat memulai branch** | Nama dan titik awal branch, lokasi aplikasi, framework, penyimpanan serta cara menyiapkan admin pertama. Kebutuhan izin tambahan per jabatan dan siapa yang berwenang memeriksa jika Widi menjadi penulis atau pelaksana masih terbuka. Dalam MVP, ACC untuk pekerjaan sendiri ditolak. |
| **Keputusan sebelum rilis tim** | Kebutuhan membawa akun atau riwayat lama, pemetaan hak bila ada impor, alamat rilis dan waktu mengarahkan portal ke aplikasi baru. Uji kemandirian dapat dilakukan sebelum keputusan rilis ini. |
```

</details>

### 5. docs/catatan/2026-11-30-halaman-liputan.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-halaman-liputan.md). Sidik isi: 333a2b08e98e.

<details>
<summary>Halaman Liputan</summary>

```markdown
# Halaman Liputan

Pengguna meminta anggota dapat mengajukan liputan dan Widi dapat menyetujui atau menolaknya sesuai PRD. Pada pratinjau lokal, anggota mengisi judul dan alasan, Widi memberi keputusan dengan catatan, dan usulan yang disetujui menghasilkan satu proyek terkait. Penyimpanan IndexedDB berlaku per browser dan asal web, dengan pembaruan antartab.
```

</details>

### 6. docs/catatan/2026-11-30-kalender-terbit.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-kalender-terbit.md). Sidik isi: 3d11844b0654.

<details>
<summary>Kalender terbit</summary>

```markdown
# Kalender terbit

Pengguna meminta Widi dan anggota melihat produk per kanal dan membuka tugas asal dari kalender. Kalender memakai tanggal target sampai produk terbit, kemudian tanggal tayang aktual. Pilihan bulan, tanggal dan kanal mengikuti akses tugas profil aktif. Widi dapat mengubah publikasi melalui detail tugas dari kalender.
```

</details>

### 7. docs/catatan/2026-11-30-laporan-mingguan.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-laporan-mingguan.md). Sidik isi: 8ef6f37a396d.

<details>
<summary>Laporan mingguan</summary>

```markdown
# Laporan mingguan

Widi meminta pilihan rentang, pencarian dan filter tugas, rekap produk terbit dan unduhan CSV. Laporan memakai tenggat atau alokasi untuk memilih tugas serta tanggal tayang aktual untuk memilih produk. Pencarian dan status berlaku pada tugas asal di kedua daftar. CSV memuat kedua daftar dan target pekanan divisi dalam rentang terpilih. Widi dapat mengisi tanggal kerja saat menugaskan dan mencatat target, satuan serta capaian per pekan.

Pengguna menilai jarak antara tanggal dan judul beranda terlalu rapat dan meminta jarak diperlebar pada menu lain. Header bersama kini memakai jarak 16 piksel di semua ukuran layar.
```

</details>

### 8. docs/catatan/2026-11-30-pengumpulan-hasil.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-pengumpulan-hasil.md). Sidik isi: 26752ca76ae3.

<details>
<summary>Pengumpulan hasil tugas</summary>

```markdown
# Pengumpulan hasil tugas

Pengguna meminta anggota mengirim hasil dari beranda dan Widi meninjau, menyetujui atau meminta revisi. Setiap kiriman menyimpan ringkasan, tautan HTTPS opsional, serta isi naskah bila ada. Keputusan dan catatan Widi melekat pada versi yang diperiksa. Kiriman proyek yang menunggu pemeriksaan masuk antrean meski tenggat berada di luar periode beranda. Data tetap disimpan di browser.
```

</details>

### 9. docs/catatan/2026-11-30-penugasan-liputan.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-penugasan-liputan.md). Sidik isi: c6bafd612e2c.

<details>
<summary>Penugasan proyek liputan</summary>

```markdown
# Penugasan proyek liputan

Pengguna meminta Widi memilih anggota, hasil yang diminta dan tenggat dari proyek yang disetujui, agar tugas muncul di beranda anggota tersebut. Penugasan disimpan bersama proyek di IndexedDB dan memakai detail tugas yang sama dengan beranda. Anggota melihat tugasnya, termasuk penugasan mendatang di luar periode terpilih. Tahap ini memakai profil dan penyimpanan lokal yang sama dengan halaman Liputan.
```

</details>

### 10. docs/catatan/2026-11-30-publikasi-per-kanal.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-publikasi-per-kanal.md). Sidik isi: 7b78db6c4981.

<details>
<summary>Publikasi per kanal</summary>

```markdown
# Publikasi per kanal

Pengguna meminta Widi menjadwalkan produk dari naskah yang disetujui dan mencatat tanggal serta tautan tayang tiap kanal. Di detail tugas naskah, Widi dapat menyiapkan produk sebelum ACC sesuai PRD. Pencatatan terbit memerlukan versi terbaru yang sudah ACC. Setiap produk menyimpan jadwal dan riwayat terbitnya sendiri.
```

</details>

### 11. docs/catatan/2026-11-30-repository-ruang-redaksi.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-repository-ruang-redaksi.md). Sidik isi: d643d14e703f.

<details>
<summary>Repository Ruang Redaksi</summary>

```markdown
# Repository Ruang Redaksi

Pengguna meminta repository baru dari folder manajerial-pj-redaksi dan memilih GitHub privat di akun Naminaths. Agen menyiapkan branch main dengan riwayat baru dari sumber aplikasi, aset, tes dan PRD. Checkout sebelumnya termasuk perubahan lokal diarsipkan terpisah.
```

</details>

### 12. docs/catatan/2026-12-03-filter-laporan-mingguan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-filter-laporan-mingguan.md). Sidik isi: e6a02ea973f7.

<details>
<summary>Tata letak filter Laporan mingguan</summary>

```markdown
# Tata letak filter Laporan mingguan

Pengguna meminta Dari tanggal, Sampai tanggal, Cari tugas, dan Status tugas sejajar dalam satu baris di desktop serta menyesuaikan ukuran layar HP. Grid mengikuti lebar panel dan beralih dari empat kolom ke dua kolom hingga satu kolom saat ruang menyempit.

Pengguna meminta tombol Pekan ini dan Unduh CSV sejajar di kanan bawah filter pada desktop. Pada panel sempit, kedua tombol tampil berdampingan dengan lebar sama.

Pengguna meminta ruang kosong di bawah filter dipadatkan dan menyarankan kartu asimetris. Saat panel cukup lebar, bidang filter berakhir di bawah isian dan hanya sisi kanan yang memanjang untuk kedua tombol. Pada panel sempit, filter dan tombol tetap berada dalam satu kartu.

Pengguna meminta kartu Tugas ikut dibuat asimetris agar judulnya naik dan sejajar dengan tombol Pekan ini dan Unduh CSV. Pada panel lebar, judul dan tombol berbagi baris, lalu daftar tugas membentang penuh di bawahnya. Pada panel sempit, judul dan daftar tugas mengikuti filter secara vertikal.

Pengguna meminta daftar Tugas lebih ringkas dengan judul, pelaksana, tenggat dan status sejajar di desktop, serta meminta padding judul Tugas dirapikan. Daftar sekarang memakai empat kolom dengan judul dan nama liputan di kolom pertama. Di panel sempit, setiap tugas tampil dalam susunan bertumpuk. Status pemeriksaan yang sama ditampilkan sekali, sementara rincian hambatan dapat dibuka dari baris tugas.

Pengguna meminta daftar Produk terbit memakai tata letak yang sama dengan daftar Tugas. Di desktop, judul, kanal, tanggal tayang aktual dan tugas asal tampil dalam empat kolom. Di HP, kanal dan tanggal berada di bawah judul, diikuti tautan ke detail tugas asal.
```

</details>

### 13. docs/catatan/2026-12-03-komponen-shadcn.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-komponen-shadcn.md). Sidik isi: a7333c093548.

<details>
<summary>Komponen antarmuka Ruang Redaksi</summary>

```markdown
# Komponen antarmuka Ruang Redaksi

Pengguna meminta shadcn/ui diterapkan pada dashboard. Tampilan tetap bersih dan sederhana seperti dashboard Studio, ikon tetap memakai Lucide React, dan fitur yang sudah tersedia tetap berjalan.

Komponen Button, Badge, Input, Textarea dan Native Select dari registry shadcn/ui dipakai pada beranda, header, formulir liputan, detail tugas, publikasi, kalender, laporan dan notifikasi sesuai kebutuhan masing-masing. Tailwind CSS 4 dikompilasi dengan plugin Vite. Tema mengikuti warna dashboard dan komponen tetap memakai font Source Sans 3. CSS halaman mempertahankan tata letak dan jarak tanggal ke judul. Dialog native tetap menangani perilaku keyboard.

Pengujian browser memeriksa alur usulan hingga publikasi, filter laporan, CSV, kalender, pembacaan notifikasi dan pergantian profil. Verifikasi ponsel dan desktop juga mencakup jarak header dan luapan horizontal.
```

</details>

### 14. docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md). Sidik isi: ea0449511c99.

<details>
<summary>Notifikasi dan pengingat penugasan reporter</summary>

```markdown
# Notifikasi dan pengingat penugasan reporter

Pengguna meminta Widi dan anggota membuka notifikasi penugasan, kiriman hasil, revisi dan publikasi dari header, menandainya dibaca serta membuka tugas terkait. Pengguna juga meminta Google Kalender mengingatkan reporter atas penugasannya dan mengonfirmasi bahwa Ruang Redaksi belum memiliki OAuth Client ID.

Lonceng menampilkan pesan sesuai profil dan akses tugas. Status baca disimpan per pesan dan profil di browser. Pembukaan pesan proyek memeriksa kembali akses pada data proyek terbaru. Dalam uji dua profil, Resti membaca penugasan, memuat ulang, membuka tugas dan menyerahkan hasil. Widi membuka kiriman dari notifikasi dan meminta revisi yang diterima Resti.

Untuk proyek dengan tenggat mendatang, Resti dan Gigih dapat membuka acara siap isi dari tugas masing-masing, mengatur pengingat, lalu menyimpannya di Google Kalender. Acara memakai tenggat dan waktu WIB. Implementasi awal menggunakan satu pengingat 30 menit sebelum tenggat. Setelah Client ID tersedia, jalur sinkronisasi atas persetujuan reporter dapat mengirim tenggat mendatang selagi profil terbuka dan izin sesi berlaku. Panggilan Calendar API diuji dengan respons simulasi. Konfigurasi dan batas penyimpanan lokal dijelaskan di [panduan Google Kalender](../google-kalender-reporter.md).

Pengguna mengganti pengingat 30 menit dengan tiga pengingat Google Kalender untuk setiap penugasan reporter, masing-masing 24 jam, 12 jam, dan 1 jam sebelum tenggat. Pengguna juga meminta konfigurasi OAuth untuk Ruang Redaksi. Pembuatan Client ID dan pengujian pengingat pada akun Google reporter masih perlu diverifikasi.

Pengguna mengonfirmasi penggunaan Helium. Proyek Google Cloud bernama Ruang Redaksi sudah dibuat menggunakan akun tim IT. Pada tahap ini Client ID OAuth belum terbit dan pengujian pengingat pada kalender reporter masih menunggu konfigurasi tersebut.

Pengguna mengizinkan penerimaan kebijakan OAuth Google. Setelah kebijakan diterima, Google Cloud mengonfirmasi pembuatan klien web OAuth Ruang Redaksi untuk origin lokal http://127.0.0.1:4473 dan http://localhost:4473. Pengguna meminta penambahan akun penguji ditunda. Pembuatan klien selesai, sedangkan verifikasi koneksi aplikasi dan pengiriman acara ke kalender reporter berlangsung terpisah.
```

</details>

### 15. docs/catatan/2026-12-03-periode-agenda.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-periode-agenda.md). Sidik isi: a278b791daf8.

<details>
<summary>Periode agenda beranda</summary>

```markdown
# Periode agenda beranda

Pengguna menyampaikan bahwa fungsi Hari ini, Pekan ini, dan Bulan ini membingungkan serta hasilnya terasa sama. Sebelumnya beranda memasukkan sebagian tugas proyek ke antrean di semua periode dan belum mempertimbangkan tanggal kerja.

Beranda kini menampilkan rentang tanggal dan jumlah tugas yang dapat dilihat profil aktif. Agenda memakai tanggal kerja atau tenggat, dengan kedua batas termasuk. Pekan berjalan Senin sampai Minggu dan bulan mengikuti kalender WIB. Tugas yang memiliki beberapa tanggal cocok hanya masuk sekali. Tugas selesai dapat dilihat dari antrean. Penugasan terbuka di luar periode dan pekerjaan yang lewat tenggat tetap dapat dibuka dari daftar terpisah. Aturan ini menggantikan pencampuran review dan revisi luar periode ke dalam antrean periode terpilih.

## Rancangan navigasi tanggal

Pengguna meminta Widi dan anggota dapat melihat hari, pekan dan bulan sebelumnya atau berikutnya, serta kembali ke periode saat ini. Pengguna menegaskan bahwa tanggal hanya menyaring jadwal kerja atau tenggat. Status tugas tetap yang terbaru, termasuk saat melihat agenda lama. Ketika berpindah tampilan, gunakan pekan atau bulan yang mencakup tanggal yang dipilih. Pengguna menyetujui rancangan tersebut untuk tahap tinjauan EGM. [Brief konsep](../../concepts_brief.md)

## Implementasi navigasi

Pengguna menyetujui penggunaan hari terakhir pada bulan yang lebih pendek serta pemulihan tanggal asal saat tersedia. Beranda Widi dan anggota memakai pilihan Hari, Pekan, dan Bulan, panah maju/mundur, dan tombol kembali ke periode berjalan. Beralih tampilan memakai tanggal yang sedang dijelajahi. Kembali ke periode berjalan memakai hari ini di WIB. Tanggal jelajah terpisah dari tanggal yang dipakai untuk memuat pekerjaan dan menentukan status terlambat.
```

</details>

### 16. docs/catatan/2026-12-03-sapaan-beranda.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-sapaan-beranda.md). Sidik isi: f9a0c6e3645a.

<details>
<summary>Sapaan beranda</summary>

```markdown
# Sapaan beranda

Pengguna meminta judul beranda menyapa nama akun aktif sesuai waktu lokal. Sapaan memakai jam perangkat dan diperbarui selama halaman terbuka serta saat jendela kembali aktif. Batas yang dipilih untuk pagi adalah 04.00, siang 11.00, sore 15.00 dan malam 18.00. Agenda menggunakan aturan WIB yang sudah ada.
```

</details>

### 17. docs/catatan/2026-12-03-sidebar-desktop.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-sidebar-desktop.md). Sidik isi: e5184cd0c67d.

<details>
<summary>Label menu sidebar desktop</summary>

```markdown
# Label menu sidebar desktop

Pengguna meminta label Laporan mingguan tetap horizontal setelah dipilih di desktop. Label navigasi pada sidebar desktop ditampilkan dalam satu baris, termasuk saat menu aktif.
```

</details>

### 18. docs/catatan/2026-12-04-daftar-target-pekanan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-04-daftar-target-pekanan.md). Sidik isi: c75a0838b47e.

<details>
<summary>Daftar target pekanan divisi</summary>

```markdown
# Daftar target pekanan divisi

Pengguna meminta pekan, nama target, jumlah, satuan dan catatan capaian sejajar di desktop serta menyesuaikan lebar HP. Daftar memakai lima kolom. Pada panel sempit, pekan dan nama target berada di baris pertama, jumlah dan satuan di bawahnya, lalu catatan capaian memakai lebar penuh.
```

</details>

### 19. docs/catatan/2026-12-04-tampilan-kalender-terbit.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-04-tampilan-kalender-terbit.md). Sidik isi: 9763098528e0.

<details>
<summary>Tampilan kartu Kalender terbit</summary>

```markdown
# Tampilan kartu Kalender terbit

Pengguna meminta kartu Kalender terbit dirapikan dengan panduan UI. Judul bulan dan panah berada dalam satu kelompok, filter kanal memiliki ruang tersendiri, dan tanggal tampil dalam kisi kalender. Hari ini, tanggal terpilih dan jumlah produk menggunakan penanda yang berbeda. Panel hasil menampilkan nama bulan yang sedang dibuka.
```

</details>

### 20. docs/catatan/2026-12-07-emoji-sapaan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-emoji-sapaan.md). Sidik isi: 1dd6e46dc424.

<details>
<summary>Emoji sapaan beranda</summary>

```markdown
# Emoji sapaan beranda

Pengguna meminta emoji yang menggambarkan pagi, siang, sore, dan malam pada sapaan beranda. Sapaan menampilkan matahari terbit, matahari, matahari terbenam, atau bulan sabit sesuai jam lokal perangkat.

Pengguna mengoreksi posisi emoji. Emoji kini mengikuti kata waktu sebelum nama pengguna, seperti pada sapaan Selamat siang dengan emoji matahari sebelum koma.
```

</details>

### 21. docs/catatan/2026-12-07-kartu-laporan-mingguan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-kartu-laporan-mingguan.md). Sidik isi: 81a500cb6b88.

<details>
<summary>Kartu filter dan Tugas di Laporan mingguan</summary>

```markdown
# Kartu filter dan Tugas di Laporan mingguan

## Permintaan pengguna

Pengguna menandai dua bagian di Laporan mingguan. Ia meminta tombol Pekan ini dan Unduh CSV digabungkan dengan kartu yang berisi isian tanggal, pencarian, dan status. Ia juga meminta bagian Tugas kembali berbentuk kotak.

## Implementasi

Filter dan kedua tombol berada dalam satu kartu. Pada desktop, empat isian sejajar dan tombol berada di kanan bawah kartu. Pada HP, isian menyesuaikan lebar panel dan kedua tombol berdampingan. Kartu Tugas berbentuk persegi panjang dengan judul dan tabel dalam batas yang sama. Koreksi ini menggantikan tata letak asimetris dalam [catatan filter sebelumnya](2026-12-03-filter-laporan-mingguan.md).

## Verifikasi

Tata letak diperiksa di Chrome pada lebar 320, 390, 999, dan 1440 piksel. Uji mencakup pengaturan rentang, tombol Pekan ini, pencarian, filter status, unduhan CSV, dan pembukaan detail tugas. Dua puluh tes Bun dan build produksi lulus.

## Peninjauan seluruh halaman

Pengguna meminta design-taste-frontend untuk merapikan Laporan mingguan Widi dengan tema gradasi dan susunan kartu yang sudah dipilih.

Tepi dan jarak kartu diselaraskan. Tombol Pekan ini dan Unduh CSV berada bersama isian dalam kartu filter. Tabel Tugas, Produk terbit, dan Target pekanan memakai kepala tabel serta jarak yang konsisten. Tugas memakai label status dan tata letak yang merapatkan pelaksana, tenggat, serta status di HP dengan ruang yang cukup. Perataan judul dan teks petunjuk pencarian dikoreksi lewat pemeriksaan visual di lebar 390 piksel.

Tombol Atur target ditempatkan dekat judul kartu, dengan tanggal berformat Indonesia. Formulir terbuka di dalam kartu Target pekanan. Fokus keyboard menuju isian nama target saat dibuka dan kembali ke tombol saat ditutup. Pesan untuk rentang tanggal yang keliru berada di kartu filter.

Uji Chrome dengan data contoh pada lebar 320, 390, 768, 820, 999, 1024, dan 1440 piksel mencakup tabel dan formulir. Filter, reset pekan, hambatan, tautan publikasi, pembukaan tugas asal, simpan dan batal edit target, serta isi unduhan CSV berhasil diuji. Dua puluh tes dan build Bun lulus. Pemeriksaan performa build lokal pada 390 dan 1440 piksel lulus.

Pemeriksaan design-taste-frontend atas luapan layar, area sentuh, fokus, dan kontras teks lulus. Audit tetap menandai kriteria halaman pemasaran seperti bagian pembuka satu layar dan struktur navigasi pemasaran.
```

</details>

### 22. docs/catatan/2026-12-07-peringatan-antrean-tugas.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-peringatan-antrean-tugas.md). Sidik isi: f8728b8fb1dd.

<details>
<summary>Peringatan dalam antrean tugas</summary>

```markdown
# Peringatan dalam antrean tugas

Pengguna meminta peringatan Butuh bantuan sejajar dengan teks di sebelahnya pada baris antrean. Ikon tampil sejajar dengan teks peringatan, dan tulisan mengikuti garis dasar nama pelaksana serta tenggat ketika tampil pada baris yang sama.

Pengguna meminta peringatan Lewat tenggat mengikuti tata letak Butuh bantuan. Peringatan memakai ikon jam dengan ukuran yang sama, mengikuti garis dasar metadata dan tetap utuh saat berpindah baris di HP.

## Perapian Antrean tugas dan Tugas saya

Pengguna meminta design-taste-frontend untuk meninjau dan merapikan Antrean tugas Widi serta Tugas saya milik anggota. Tema gradasi yang sudah disetujui dipakai di desktop dan HP.

Kepala kartu menampilkan periode agenda dan pemilih Aktif, Review, serta Selesai dengan jumlah tugas. Pemilih bersegmen menggantikan tab bergaris bawah. Baris menampilkan judul, nama liputan, tenggat dan status. Antrean Widi juga menampilkan nama pelaksana. Pada kartu sempit, status turun ke bawah metadata, dan setiap peringatan dapat berpindah baris sebagai satu kesatuan. Tautan langsung ke daftar menggulir setelah kartu agenda tersedia.

Uji Chrome memakai data uji terpisah dengan judul panjang, jadwal kerja yang berbeda dari tenggat, dan kedua peringatan pada satu tugas. Antrean Widi dan Tugas saya anggota diperiksa pada 320, 390, 430, 768, 820, 999, 1024, dan 1440 piksel. Uji mencakup filter dan jumlahnya, pergantian periode, tugas pribadi dan dibagikan, pembukaan detail, fokus keyboard, serta tautan langsung. Dua puluh tes Bun dan build produksi lulus.

Pemeriksaan design-taste-frontend untuk kedua profil lulus pada area sentuh, luapan horizontal, dan fokus. Audit menandai penataan hero halaman pemasaran serta ruang kosong di kanan label status yang ringkas pada HP. Ringkasan periode memakai warna tinta tema setelah pemeriksaan menemukan kontras 6,34:1 di profil anggota. Kontras warna baru pada latar putih adalah 13,70:1. Uji performa mencatat peringatan beban CPU dan ukuran foto pada Beranda.
```

</details>

### 23. docs/catatan/2026-12-07-rapikan-beranda.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-rapikan-beranda.md). Sidik isi: 53c657600b15.

<details>
<summary>Tinjauan tata letak beranda</summary>

```markdown
# Tinjauan tata letak beranda

Pengguna meminta peninjauan dan perapian beranda Widi dan anggota memakai design-taste-frontend dengan gradasi yang sudah disetujui. Pemilih Hari, Pekan, Bulan dan panah tanggal kini berada pada satu panel agenda. Di desktop, foto prioritas dan panel tenggat memakai batas kolom yang sama. Di HP, tindakan tugas tampil sebelum foto, dan status berada di bawah metadata tugas. Kredit foto dipindah ke bagian bawah beranda.

Tinjauan browser menemukan tombol menu dan lonceng berukuran kurang dari 44 piksel. Area sentuh keduanya diperbesar menjadi 44 piksel, dan tombol menu menyatakan status buka kepada pembaca layar.
```

</details>

### 24. docs/catatan/2026-12-07-rapikan-kalender-terbit.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-rapikan-kalender-terbit.md). Sidik isi: 6b4869c56302.

<details>
<summary>Tinjauan tata letak Kalender terbit</summary>

```markdown
# Tinjauan tata letak Kalender terbit

## Permintaan pengguna

Pengguna meminta peninjauan dan perapian Kalender terbit untuk Widi dan anggota dengan design-taste-frontend. Tema gradasi yang sudah disetujui menjadi acuan untuk tampilan desktop dan HP.

## Implementasi

Kisi tanggal dan daftar produk tampil berdampingan mulai lebar layar 1200 piksel. Pada layar yang lebih sempit, panel daftar produk berada di bawah kalender. Kepala kartu memakai gradasi tema bawaan untuk menyatukan navigasi bulan dan filter kanal. Filter mengisi ruang yang tersedia ketika kepala kartu menjadi dua baris.

Tanda hari ini, tanggal terpilih, dan jumlah produk dibedakan di kisi. Daftar hasil menampilkan jumlah produk serta penanda Terjadwal, Siap terbit, dan Terbit. Produk dikelompokkan menurut tanggal target atau tanggal tayang aktual. Tindakan Buka tugas tetap tersedia pada setiap baris produk sesuai akses profil.

## Verifikasi

Uji Chrome dengan profil terpisah mencakup pengelolaan jadwal dan tanggal tayang oleh Widi, penyaringan kanal, pemilihan tanggal dari keyboard, perpindahan bulan, akses Nayu dan Resti, serta pembukaan tugas asal. Uji tata letak dengan data pada lebar 320, 390, 768, 820, 999, 1024, 1199, 1200, dan 1440 piksel tidak menemukan luapan mendatar. Tinggi kontrol yang diuji minimal 44 piksel.

Hasil design-taste-frontend menandai 31 temuan aturan halaman pemasaran, termasuk hero satu layar, judul per bagian dan struktur navigasi satu baris. Pemeriksaan ukuran tombol, benturan elemen, luapan layar, nama kontrol dan kontras teks lulus. Dua puluh tes Bun dan build produksi lulus.

Pemeriksaan performa build lokal pada 1440 dan 390 piksel lulus. Halaman memuat sekitar 150 KiB dan lima permintaan pada pratinjau tanpa data uji, dengan pergeseran tata letak terukur 0.
```

</details>

### 25. docs/catatan/2026-12-07-rapikan-liputan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-rapikan-liputan.md). Sidik isi: c2dc860d1c0a.

<details>
<summary>Tinjauan tata letak Liputan</summary>

```markdown
# Tinjauan tata letak Liputan

## Permintaan pengguna

Pengguna meminta peninjauan dan perapian halaman Liputan Widi dan anggota dengan design-taste-frontend. Tema gradasi yang sudah disetujui tetap dipakai. Tampilan harus rapi di desktop dan HP.

## Implementasi

Pemilih Usulan dan Proyek memakai gaya pemilih periode Beranda. Pemilih sejajar dengan Ajukan liputan di desktop dan mengisi baris tersendiri di HP. Judul usulan ditampilkan sebelum pengusul dan tanggal. Status dan tombol Tinjau usulan berada dalam satu kelompok. Catatan keputusan dibedakan secara visual dari alasan pengajuan.

Alur penugasan menempatkan tindakan di kepala bagian proyek. Jadwal dan tenggat berpasangan saat lebar mencukupi. Anggota dapat membuka detail dari baris tugas yang menampilkan pelaksana dan tenggat WIB. Penyesuaian memakai komponen shadcn/ui, ikon Lucide React, dan token tema yang tersedia.

## Verifikasi

Uji browser lokal memakai profil terpisah. Resti dapat mengajukan usulan, Widi menyetujui dan menolak usulan, dan Gigih membuka detail tugas yang diberikan Widi. Resti dapat membaca catatan keputusan. Proyek tampil sesuai pengusul dan penugasan. Pada lebar 320, 390, 768, 999, dan 1440 piksel, daftar dan formulir yang diuji tidak meluap mendatar dan kontrol berukuran minimal 44 piksel.

Pemeriksaan design-taste-frontend menemukan aturan halaman pemasaran yang masih terbuka, termasuk hero satu layar, navigasi yang simetris, dan tombol penutup. Pemeriksaan ukuran tombol, benturan elemen dan sapuan ukuran layar dalam laporan skill tidak menemukan masalah.
```

</details>

### 26. docs/catatan/2026-12-07-tema-dashboard.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-tema-dashboard.md). Sidik isi: 6182811ef5e7.

<details>
<summary>Pratinjau tema dashboard</summary>

```markdown
# Pratinjau tema dashboard

Pengguna meminta rancangan tema segar dengan gradasi dan tipografi yang nyaman dibaca, memakai panduan Web Interface Guidelines. Pratinjau bisa dibuka dengan parameter tema=segar. Gradasi mint, biru muda, dan lavender mengisi latar serta kartu prioritas. Panel kerja memakai permukaan terang, aksen teal gelap, dan Source Sans 3 dengan jarak baris yang lebih longgar. Tema tersedia sebagai pratinjau sesuai tahap rancangan.

Pengguna menyetujui tema pratinjau dan meminta tema menjadi bawaan untuk Widi serta anggota, termasuk tampilan HP. Tema kini dimuat dari alamat biasa dashboard dan pada semua halaman. Tautan pratinjau lama tetap membuka dashboard bertema sama.
```

</details>

### 27. docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md). Sidik isi: 6224ae4f82d1.

<details>
<summary>Audit fitur Ruang Redaksi · 8 Desember 2026</summary>

```markdown
# Audit fitur Ruang Redaksi · 8 Desember 2026

**Permintaan pengguna.** Audit fitur Tim Redaksi dan rangkum fitur yang belum tersedia dan paling perlu ditambahkan. Ruang lingkupnya adalah repository mandiri, beranda Widi dan kelima anggota, serta alur pada [PRD v1.0](../PRD-dashboard-tim-redaksi.md). Urutan di bawah merupakan rekomendasi audit untuk penggunaan tim sehari-hari. Pengguna belum menetapkan urutan implementasi.

## Ringkasan untuk Widi

Alur usulan sampai publikasi dan rekap sudah bisa dicoba secara lokal. Hambatan terbesar untuk pemakaian tim adalah identitas dan penyimpanan. Dalam pengujian, usulan Resti tidak muncul di sesi browser Widi yang terpisah. Ketika beralih ke profil Widi di penyimpanan yang sama, usulan langsung bisa diputuskan dan dijadikan penugasan. Ada pula perbedaan penting antara menerima hasil dan menyelesaikan pekerjaan. Laporan menampilkan tugas uji sebagai **Aktif · Hasil diterima**. Saat ini tidak ada tindakan untuk menutup tugas tersebut.

## Inventaris fitur

| Area | Sudah tersedia pada pratinjau | Kekurangan dan dampak |
| --- | --- | --- |
| Akun, peran dan divisi | Pemilih enam profil menampilkan jabatan. Antarmuka membedakan Widi, pelaksana dan rekan dengan akses baca. | Belum ada login Google untuk aplikasi, sesi terverifikasi, pemeriksaan izin di server, atau pengelolaan divisi/staf oleh admin. Nama dan jabatan ditetapkan dalam kode. Penonaktifan akun, daftar tugas yang harus dialihkan, dan lingkup baca lintas divisi dalam PRD belum tersedia. |
| Data bersama | Usulan serta proyek tersimpan di IndexedDB. Agenda contoh, target pekanan dan penanda notifikasi dibaca memakai penyimpanan lokal. Proyek dapat dibuka kembali di browser yang sama. | Dua profil browser terpisah tidak berbagi pekerjaan. Tugas contoh yang dibuat relatif terhadap hari berjalan ikut menjadi masukan agenda dan laporan. Dibutuhkan ruang kerja tim yang dapat dimulai kosong, data persisten, dan data contoh khusus pratinjau. |
| Beranda, antrean, tenggat dan hambatan | Prioritas, Hari/Pekan/Bulan, navigasi tanggal, status terbaru, daftar pribadi/tim, tenggat, hambatan, dan tugas di luar periode. Anggota bisa mencatat progres dan hambatan. Pelaksana atau Widi bisa menandai hambatan teratasi. | Lewat tenggat baru ditandai setelah tanggal berganti. Tugas pukul 09.00 masih dihitung jatuh tempo hari ini pada pukul 11.00 WIB. Pilihan Kanban belum tersedia. |
| Usulan dan proyek Liputan | Anggota atau Widi mengajukan judul dan alasan. Widi menyetujui atau menolak dengan catatan. Persetujuan berulang yang sama menghasilkan satu proyek. Proyek menampilkan penugasan, pelaksana, dan jumlah produk terbit dari yang direncanakan. | Widi belum bisa membuat proyek langsung dari rapat. Foto yang muncul di beranda berasal dari aset contoh. Belum ada foto pada kartu proyek yang merujuk ke bukti reporter dan mengikuti hak aksesnya. |
| Penugasan | Widi dapat memberi beberapa tugas per proyek, memilih satu anggota per tugas, hasil yang diminta, jenis, tenggat WIB, dan beberapa tanggal kerja. Tugas muncul pada agenda pelaksana. | Sesudah disimpan, PIC, tenggat dan alokasi belum dapat dikoreksi dengan alasan, nama pengubah, dan waktu. Perubahan jadwal produk sudah tersedia terpisah. |
| Hasil dan pemeriksaan | Pelaksana mengirim ringkasan, satu tautan HTTPS opsional, dan teks naskah jika relevan. Riwayat versi menyimpan keputusan Widi. Hasil lapangan dapat diterima, naskah dapat diberi ACC, dan keduanya dapat diminta revisi. | Belum ada tindakan menyelesaikan atau membuka kembali tugas dengan alasan. Bukti dan naskah belum dapat diberi keputusan independen dalam satu tugas. Editor masih berupa teks biasa saat mengirim. Draf naskah berformat dan penulisan oleh Kepala dengan pemeriksa berbeda belum didukung. |
| Berbagi dan bahan liputan | Tugas contoh yang sudah dibagikan dapat dibaca rekan di bagian Dibagikan. | Pada tugas baru, pelaksana belum bisa memberi atau mencabut akses, berkomentar pada tugas/versi, atau mengelola catatan narasumber terbatas. Contohnya, Resti belum bisa memberi Nayu akses ke hasil wawancara sambil membatasi catatan narasumber bagi Resti dan Widi. |
| Publikasi per kanal | Widi bisa menjadwalkan Website, Kumparan, Instagram, TikTok dan Threads sebelum ACC, mengubah jadwal atau versi, lalu mencatat URL HTTPS dan tanggal tayang. Versi terbaru harus disetujui untuk mencatat tayang. Setiap produk yang terbit mempertahankan versinya. | Fungsi editorial inti tersedia di pratinjau. Penggunaan bersama bergantung pada data tim. Penerbitan otomatis ke CMS atau media sosial berada di luar alur pencatatan tayang yang diminta. |
| Kalender terbit | Pilih bulan, hari dan kanal. Produk terjadwal memakai tanggal target, produk terbit memakai tanggal aktual. Widi dan anggota dapat membuka tugas sesuai akses profil. | Kalender di perangkat lain belum memperoleh produk yang dicatat Widi. Model data bersama akan memperbaiki kalender dan laporan sekaligus. |
| Laporan mingguan, ekspor dan target | Widi mencari dan menyaring tugas, melihat pemeriksaan/hambatan, produk menurut tanggal tayang aktual, membuka tugas, mengelola target pekanan dan mengunduh CSV. Alokasi dan tenggat di pekan yang sama dihitung sekali per tugas. | Rekap operasional membutuhkan pemisahan data contoh dan status selesai yang dapat diubah. Saat ini tersedia satu target per pekan dengan catatan capaian manual. Beberapa target per kanal bisa menyusul jika dibutuhkan. |
| Notifikasi | Penugasan, kiriman, revisi, persetujuan dan publikasi memiliki pemberitahuan sesuai profil. Pesan bisa ditandai sudah dibaca dan membuka tugas asal dengan pengecekan akses lokal. | Lonceng belum memberi tahu pembagian akses, komentar, hambatan, lewat tenggat dan pembukaan kembali. Penanda dibaca belum mengikuti pengguna ke perangkat lain. |
| Google Kalender reporter | Client ID sudah dikonfigurasi untuk pratinjau lokal. Resti dan Gigih bisa menghubungkan kalender untuk tugas proyek miliknya. Pengiriman disiapkan dengan tiga pengingat, 24 jam, 12 jam, dan 1 jam sebelum tenggat. Tersedia juga unduhan acara kalender. | Pengiriman tugas baru bergantung pada profil reporter terbuka dan izin sesi aktif. Setelah acara tersimpan, pengingat ditangani Google. Pengiriman dan penerimaan nyata pada akun kedua reporter belum terverifikasi. |

## Urutan penambahan yang disarankan

| Urutan | Pekerjaan | Bukti siap dipakai |
| --- | --- | --- |
| 1 · Sebelum data redaksi asli dipakai | **Login Google terdaftar, data bersama dan hak akses server.** Siapkan cara mendaftarkan enam anggota, menonaktifkan akses dan memulai ruang kerja kosong. | Resti mengajukan dari HP, Widi melihat dan menugaskan dari laptop, lalu Resti melihat tugasnya setelah muat ulang. Anggota yang tidak berhak tidak bisa membuka tugas. CSV tim hanya memuat pekerjaan yang dicatat tim. |
| 2 · Sebelum mengandalkan rekap | **Selesaikan/buka kembali tugas dan koreksi penugasan.** Catat siapa yang mengubah PIC atau tenggat, kapan, serta alasannya. Periksa tenggat hingga menit WIB. | Setelah hasil diterima, tugas dapat ditutup dan muncul di filter Selesai. Buka kembali memerlukan alasan. Perubahan PIC muncul di agenda pemilik baru dan perubahan tenggat tercermin pada peringatan. |
| 3 · Sebelum serah terima reporter ke jurnalis | **Bagikan/cabut akses, komentar tugas atau versi, serta catatan narasumber terbatas.** | Resti berbagi bahan dengan Nayu. Nayu dapat membaca dan berkomentar. Catatan narasumber hanya terlihat bagi Resti dan Widi. Setelah akses dicabut, membuka tugas dari pemberitahuan lama juga ditolak. |
| 4 · Untuk tenggat dan hambatan di lapangan | **Lengkapi kejadian pada lonceng dan kirim penugasan ke Google Kalender di latar belakang.** Dahulukan notifikasi hambatan dan lewat tenggat. Uji integrasi pada akun Resti dan Gigih setelah keduanya diberi akses uji. | Widi mendapat pemberitahuan saat reporter meminta bantuan. Penugasan yang dibuat ketika dashboard reporter ditutup masuk sekali ke kalender yang benar. Perubahan tenggat memperbarui acara yang sama dengan ketiga pengingat. |

Sesudah alur di atas berjalan, lengkapi proyek langsung dari rapat, pemisahan keputusan bukti dan naskah dalam satu tugas, draf berformat, dan tampilan Kanban. Bila Widi akan menulis atau menjadi pelaksana, tim perlu menunjuk pemeriksa lain yang berhak memberi ACC. Chat, Gantt dan KPI historis tetap menjadi gagasan pengembangan dalam PRD.

## Verifikasi dan sumber

- Pada dua sesi browser terisolasi, usulan sintetis Resti tidak muncul di sesi Widi yang terpisah. Pada penyimpanan yang sama, pengujian berhasil melalui pengajuan, persetujuan, penugasan kembali ke Resti, kiriman hasil, penerimaan oleh Widi dan pencarian tugas itu di laporan.
- Dengan satu naskah contoh, produk Website diuji dari penjadwalan sebelum ACC, status Siap terbit setelah ACC, hingga pencatatan tayang. Kalender membuka tugas asal. Berkas CSV yang diunduh memuat produk dan tugas yang dicari serta menyaring tugas lain.
- Keenam profil membuka antrean yang sesuai. Pada profil Resti, status baca pesan bertahan setelah muat ulang, pesan membuka detail tugas dan halaman laporan Widi tidak tersedia lewat navigasi profil anggota.
- Seluruh **20 tes** di enam berkas lulus melalui Bun. Pengujian Google Kalender memakai respons API simulasi. Audit mencakup repository mandiri dan pratinjau lokal per 8 Desember 2026. Pengiriman ke akun Google reporter dan lingkungan produksi belum diuji.
- Rujukan implementasi untuk akun, agenda, hak akses dan penugasan. [Aplikasi dan profil](../../apps/redaksi/src/App.jsx) · [Beranda](../../apps/redaksi/src/Home.jsx) · [Aturan tugas](../../apps/redaksi/src/model.js) · [Penyimpanan proyek](../../apps/redaksi/src/liputan.js) · [Formulir penugasan](../../apps/redaksi/src/ProjectAssignments.jsx) · [Detail tugas](../../apps/redaksi/src/TaskDetail.jsx)
- Rujukan implementasi untuk pekerjaan hilir. [Aturan publikasi](../../apps/redaksi/src/publication.js) · [Kalender terbit](../../apps/redaksi/src/Calendar.jsx) · [Laporan dan target](../../apps/redaksi/src/Report.jsx) · [Aturan CSV](../../apps/redaksi/src/report.js) · [Notifikasi](../../apps/redaksi/src/notifications.js) · [Sinkronisasi kalender reporter](../../apps/redaksi/src/ReporterCalendar.jsx) · [Panduan integrasi](../google-kalender-reporter.md)
```

</details>

### 28. docs/catatan/2026-12-08-dialog-konfirmasi.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-dialog-konfirmasi.md). Sidik isi: f79dc19c5710.

<details>
<summary>Dialog konfirmasi Ruang Redaksi · 8 Desember 2026</summary>

```markdown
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
```

</details>

### 29. docs/catatan/2026-12-08-ruang-kerja-tim.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-ruang-kerja-tim.md). Sidik isi: 972a0312e5a5.

<details>
<summary>Ruang kerja bersama dan persetujuan akses tim · 8 Desember 2026</summary>

```markdown
# Ruang kerja bersama dan persetujuan akses tim · 8 Desember 2026

## Permintaan dan koreksi pengguna

Pengguna memilih prioritas pertama dari [audit fitur](2026-12-08-audit-fitur-ruang-redaksi.md). Pengguna meminta login Google, data bersama, hak akses di server, dan pemisahan contoh dari data tim agar usulan Resti dari HP terlihat oleh Widi di laptop.

Pengguna mengoreksi urutan pendaftaran. Semua pengguna masuk melalui Google terlebih dahulu, kemudian pengelola menetapkan perannya. Pengguna menunda penentuan alamat email anggota dan menyatakan belum memiliki VPS atau hosting. Akun pengelola produksi dan alamat rilis belum ditetapkan.

## Implementasi

- Halaman utama membuka ruang kerja dengan login Google. Server memverifikasi token Google dan tantangan browser lalu mengenali akun berdasarkan identitas Google yang stabil. Pengguna baru memperoleh status menunggu. Pengelola pertama ditetapkan secara lokal sesudah orang itu masuk sekali. Widi dan pengelola akses memiliki kewenangan tersendiri.
- Melalui **Kelola akses tim**, pengelola memilih akun yang telah masuk lalu menetapkan satu dari enam profil redaksi. Profil yang sama hanya dapat aktif pada satu akun. Persetujuan muncul pada layar yang sedang menunggu. Pengalihan profil dan pencabutan akses mengakhiri sesi lama. Hak pengelola juga dapat dicabut di terminal server.
- Layanan Bun dan SQLite menyimpan usulan, penugasan, hasil, pemeriksaan, produk, target pekanan, dan penanda notifikasi dibaca. Pembacaan serta perubahan mengikuti profil dalam sesi server. Perubahan dari anggota lain dimuat ulang secara otomatis saat tab terlihat atau pengguna kembali ke tab.
- Ruang kerja dimulai kosong. Halaman contoh dibuka eksplisit melalui `?mode=demo` dan memakai penyimpanan browser. Data demo tidak disalin ke basis data tim atau CSV tim. Konfigurasi web Google lokal yang sudah ada dapat dipakai untuk login. Ruang kerja dapat dijalankan sebagai satu layanan di belakang HTTPS dengan volume persisten ketika tim memiliki alamat bersama.

## Verifikasi

- Uji browser memakai tiga sesi terisolasi, penyedia identitas Google simulasi dan server aplikasi sebenarnya dengan SQLite sementara. Pengelola menetapkan peran bagi akun Widi dan Resti sesudah mereka masuk. Sebelum disetujui, akun tidak dapat membaca data kerja atau daftar akun. Sesudah disetujui, kedua halaman yang menunggu terbuka tanpa muat ulang manual.
- Usulan dari tampilan HP Resti muncul di tab desktop Widi dalam 2,34 detik. Setelah Widi menyetujui dan membuat penugasan, tugas muncul di antrean Resti dalam 2,84 detik. CSV berisi satu tugas uji tanpa contoh. Keluar dan penonaktifan anggota menghentikan akses pada permintaan berikutnya.
- Tampilan diuji pada lebar 320 dan 1.440 piksel. Pemeriksaan terpisah mengonfirmasi bahwa mode demo tidak mengirim permintaan API ruang kerja. Semua 28 tes Bun dan build produksi lulus. Perintah server produksi juga diuji untuk halaman utama, berkas JavaScript, konfigurasi login dan penolakan akses anonim.
- Server pengembangan lokal membaca Client ID. Basis data tim asli belum berisi akun Google. Login nyata oleh anggota dan akses antardua perangkat fisik melalui alamat HTTPS belum diuji. [Panduan aktivasi pengelola dan server](../../apps/redaksi/README.md)
```

</details>

### 30. docs/catatan/arah-proyek.md

Sumber: [buka dokumen asli](docs/catatan/arah-proyek.md). Sidik isi: 2f97c4229bba.

<details>
<summary>Arah Ruang Redaksi</summary>

```markdown
# Arah Ruang Redaksi

Repository mandiri menggantikan checkout cabang manajerial-pj sebagai tempat pengembangan beranda Widi dan lima anggota. [Keputusan repository](2026-11-30-repository-ruang-redaksi.md) · [PRD](../PRD-dashboard-tim-redaksi.md)

Pengguna memilih prioritas data bersama serta mengoreksi urutan pendaftaran. Semua pengguna masuk dahulu melalui Google, kemudian pengelola menetapkan profil dan hak akses mereka. Ruang kerja tim menggunakan data server dan pratinjau contoh dibuka terpisah. Penetapan alamat akun di awal digantikan dengan persetujuan sesudah login. [Keputusan dan verifikasi ruang kerja tim](2026-12-08-ruang-kerja-tim.md)

Pengembangan berlanjut dari beranda ke pengajuan usulan, keputusan Widi dan proyek dari usulan yang disetujui. [Halaman Liputan](2026-11-30-halaman-liputan.md)

Proyek yang telah disetujui dapat dilanjutkan ke penugasan Widi dan beranda anggota. [Penugasan proyek liputan](2026-11-30-penugasan-liputan.md)

Setelah penugasan, anggota menyerahkan hasil dan Widi memeriksa tiap versi. [Pengumpulan hasil tugas](2026-11-30-pengumpulan-hasil.md)

Setelah pemeriksaan naskah, Widi mengelola [publikasi per kanal](2026-11-30-publikasi-per-kanal.md) dari detail tugas.

Produk per kanal dapat ditelusuri dari [Kalender terbit](2026-11-30-kalender-terbit.md) ke tugas asal.

Perapian kartu Kalender terbit dilanjutkan dengan daftar produk di samping kalender pada layar lebar dan di bawah kalender pada layar sempit. Penanda tanggal serta status produk mengikuti tema gradasi Widi dan anggota. [Tinjauan tata letak Kalender terbit](2026-12-07-rapikan-kalender-terbit.md)

Widi dapat meninjau pekerjaan dan produk divisi dalam [Laporan mingguan](2026-11-30-laporan-mingguan.md).

Laporan mingguan memakai satu kartu untuk filter dan tombol serta satu kartu persegi panjang untuk judul dan daftar Tugas. Koreksi ini menggantikan susunan asimetris. Perapian halaman menyelaraskan ketiga tabel dan menempatkan formulir pengaturan di dalam kartu Target pekanan. [Perapian kartu Laporan mingguan](2026-12-07-kartu-laporan-mingguan.md)

[Notifikasi dan pengingat reporter](2026-12-03-notifikasi-dan-pengingat-reporter.md) menghubungkan aktivitas tugas ke header dan tenggat reporter ke Google Kalender.

Untuk penugasan reporter, pengguna mengganti jeda awal 30 menit dengan pengingat 24 jam, 12 jam, dan 1 jam sebelum tenggat dan meminta penyiapan OAuth Google Kalender. [Keputusan pengingat reporter](2026-12-03-notifikasi-dan-pengingat-reporter.md)

Untuk keputusan editorial dan penonaktifan akses, dialog konfirmasi memakai Base UI dan animasi Motion dengan tema gradasi dashboard. [Dialog konfirmasi](2026-12-08-dialog-konfirmasi.md)

Komponen antarmuka memakai [shadcn/ui dan Tailwind CSS](2026-12-03-komponen-shadcn.md), dengan ikon Lucide React dan tata letak sederhana yang mengikuti dashboard Studio.

[Periode agenda beranda](2026-12-03-periode-agenda.md) mengikuti tanggal kerja atau tenggat. Review dan revisi di luar periode tetap dapat dibuka dari daftar terpisah.

Rancangan [navigasi tanggal agenda](../../concepts_brief.md) masuk tahap tinjauan. Rancangan memperluas pilihan periode berjalan ke periode lain dengan tanggal acuan yang tetap saat berganti tampilan. [Keputusan pengguna](2026-12-03-periode-agenda.md)

Navigasi tanggal agenda kini diterapkan di beranda. Keputusan akhir bulan dan pembaruan implementasi tercatat di [periode agenda beranda](2026-12-03-periode-agenda.md).

Antrean tugas Widi dan Tugas saya anggota memakai pemilih status bersegmen, periode di kepala kartu, dan baris dengan konteks liputan serta status yang menyesuaikan lebar. Tautan langsung membuka posisi kartu setelah agenda siap. [Perapian daftar tugas](2026-12-07-peringatan-antrean-tugas.md)

Judul beranda menyapa profil aktif sesuai [jam lokal perangkat](2026-12-03-sapaan-beranda.md).

Setelah menyetujui pratinjau, pengguna menetapkan [tema dashboard](2026-12-07-tema-dashboard.md) sebagai tampilan bawaan untuk Widi dan anggota.

Tampilan Liputan Widi dan anggota mengikuti tema gradasi bawaan, dengan pemilih Usulan dan Proyek, baris usulan, serta formulir penugasan yang menyesuaikan lebar layar. [Tinjauan tata letak Liputan](2026-12-07-rapikan-liputan.md)
```

</details>

### 31. docs/google-kalender-reporter.md

Sumber: [buka dokumen asli](docs/google-kalender-reporter.md). Sidik isi: 71b5a7b90251.

<details>
<summary>Google Kalender untuk reporter</summary>

```markdown
# Google Kalender untuk reporter

Resti dan Gigih dapat mengaktifkan sinkronisasi dari detail penugasan mereka. Reporter memilih akun Google yang kalender utamanya akan menerima tenggat. Selama profil reporter terbuka dan izin sesi berlaku, aplikasi juga menyimpan penugasan baru yang muncul. Acara memakai tanggal dan jam tenggat WIB, judul tugas, serta pengingat popup 24 jam, 12 jam, dan 1 jam sebelumnya. Google Kalender menangani pengingat setelah acara tersimpan. Saat reporter menyambungkan kembali sesi, acara mendatang yang sebelumnya disimpan aplikasi akan memakai ketiga pengingat tersebut. Google hanya dapat mengirim pengingat yang waktunya masih akan datang. Izin notifikasi pada perangkat mengikuti pengaturan Google Kalender.

## Menyiapkan akses Google

1. Aktifkan Google Calendar API pada proyek Google Cloud untuk Ruang Redaksi. Siapkan layar persetujuan OAuth. Tambahkan akun reporter sebagai pengguna uji jika aplikasi eksternal masih dalam mode pengujian.
2. Buat OAuth client bertipe **Web application**. Daftarkan origin yang dipakai aplikasi, termasuk port lokal bila ada (misalnya `http://127.0.0.1:4473`), dan origin HTTPS aplikasi saat diterbitkan.
3. Di `apps/redaksi/.env.local`, isi `VITE_GOOGLE_CALENDAR_CLIENT_ID` dengan **Client ID** web. Nilai ini bersifat publik. Simpan client secret di luar kode dan konfigurasi frontend. Jalankan ulang server Bun atau build ulang untuk memuat konfigurasi.
4. Buka penugasan reporter dengan tenggat mendatang, pilih **Hubungkan dan sinkronkan penugasan saya**, lalu izinkan akses kalender milik akun yang dipilih. Pesan konfirmasi pada detail tugas muncul setelah Calendar API berhasil menyimpan acara.
5. Pilih **Hentikan sinkronisasi** untuk menghentikan kiriman berikutnya. Acara yang telah disimpan dapat dikelola di Google Kalender. Mengganti profil, memuat ulang halaman, atau berakhirnya izin sesi memerlukan penyambungan kembali. Token disimpan di memori sesi.

Pengiriman memakai Calendar API pada kalender utama dengan scope `calendar.events.owned`. ID acara diturunkan dari identitas proyek, tugas dan reporter agar pengiriman ulang ke kalender yang sama mempertahankan satu acara. Saat aplikasi reporter tertutup, penugasan baru menunggu sampai reporter membuka profilnya dan menyambungkan sesi kembali. Pengiriman sepanjang waktu dari server memerlukan penyimpanan penugasan bersama dan alur otorisasi server tersendiri.

Tanpa Client ID, **Tambahkan ke Google Kalender** membuka formulir acara dengan judul dan waktu WIB yang sudah terisi. Reporter memilih kalender, menetapkan pengingat 24 jam, 12 jam, dan 1 jam sebelum tenggat dan menekan **Simpan**. Perubahan tenggat pada acara manual harus diperbarui di Google Kalender. [Panduan acara siap isi](https://developers.google.com/workspace/calendar/api/concepts/inviting-attendees-to-events).

Reporter juga dapat memilih **Unduh acara (.ics)** dan mengimpornya lewat Google Kalender. Setelah impor, periksa pengingat pada acara karena aplikasi kalender dapat menerapkan setelan pengingatnya sendiri.

Lihat [panduan otorisasi Google](https://developers.google.com/identity/oauth2/web/guides/use-token-model), [daftar scope Calendar API](https://developers.google.com/workspace/calendar/api/auth), dan [referensi pembuatan acara](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert).
```

</details>
````

</details>

### 4. docs/PRD-dashboard-tim-redaksi.md

Sumber: [buka dokumen asli](docs/PRD-dashboard-tim-redaksi.md). Sidik isi: de834c8f4af1.

<details>
<summary>PRD · Dashboard Tim Redaksi Pandangan Jogja</summary>

```markdown
# PRD · Dashboard Tim Redaksi Pandangan Jogja

**Versi 1.1 · 8 Desember 2026.** Revisi atas rancangan 30 November menyelaraskan alur masuk dengan [keputusan akses tim](catatan/2026-12-08-ruang-kerja-tim.md).

**Keputusan pengguna.** Dashboard Tim Redaksi akan dirancang dan dibangun dari nol di branch baru. Pengguna menginginkan tampilan yang bersih dan sederhana seperti dashboard Tim Studio, serta aplikasi yang dapat berjalan mandiri dari Redaksi lama. Dokumen ini menjabarkan usulan cakupan versi pertama, perilaku produk dan cara mengujinya. Implementasi serta rilis merupakan tahap berikutnya.

## 1. Masalah dan hasil yang dituju

Reporter lapangan perlu mengetahui tugas berikutnya, melaporkan hambatan dan menyerahkan hasil dari ponsel. Jurnalis multiplatform perlu menelusuri bahan liputan, revisi naskah dan produk untuk tiap kanal pada penugasannya. Kepala Divisi perlu menemukan keputusan yang menunggu, membantu anggota yang terhambat dan memastikan setiap produk tercatat saat tayang. Ketiganya bekerja dari catatan liputan yang sama agar laporan mingguan dapat disusun dari pekerjaan yang sudah dicatat.

**Satuan keberhasilan MVP adalah satu liputan dari penugasan sampai rekap.** Contoh yang dipakai sepanjang perancangan adalah liputan pasar tradisional yang menghasilkan artikel Website dan video Instagram. Kepala harus bisa menjelaskan siapa yang mengerjakan liputan, versi mana yang mendapat persetujuan dan produk mana yang sudah terbit, meskipun tanggal tayang keduanya berbeda.

## 2. Arti “dibangun dari nol”

| Bagian | Persyaratan untuk aplikasi baru |
| --- | --- |
| Kode dan antarmuka | Branch baru memiliki titik masuk aplikasi, komponen, navigasi, gaya dan implementasi aturan editorial sendiri. Studio menjadi referensi visual. Setiap pustaka umum yang dipilih dideklarasikan sebagai dependensi aplikasi baru. |
| Layanan dan data | Aplikasi memiliki antarmuka layanan, skema penyimpanan, inisialisasi data kosong dan konfigurasi sendiri. Semua alur MVP berjalan tanpa mengimpor modul Redaksi lama, memanggil API lamanya, membaca basis data lamanya atau mengambil data dari penyimpanan browser lama. |
| Identitas dan portal | Pengguna masuk terlebih dahulu dengan Google. Akun baru menunggu persetujuan tanpa akses ke data kerja. Pengelola memilih akun yang sudah masuk dan menetapkan profil timnya. Keanggotaan, peran dan sesi diperiksa oleh aplikasi baru. Redaksi dan Studio memiliki sesi dan penyimpanan masing-masing. Portal pemilih tim dapat menaut ke alamat masuk Redaksi baru saat siap. |
| Menjalankan dan menguji | Instalasi, pengujian dan build menggunakan Bun serta lockfile Bun. Tim dapat menyiapkan admin pertama, anggota dan data contoh melalui prosedur aplikasi baru di lingkungan kosong. Pemeriksaan kemandirian ada pada uji 1 di bawah. |

Pemilihan framework, basis data dan struktur folder berada pada tahap desain teknis. Riwayat Git boleh berada di repository yang sama. Pemindahan akun atau arsip liputan lama, bila dibutuhkan, mempunyai keputusan dan proses tersendiri sebelum pergantian layanan.

## 3. Tim Redaksi dan hak akses

**Susunan tim yang ditetapkan pengguna**

| Anggota | Jabatan redaksi |
| --- | --- |
| Widi | Penanggung jawab divisi / Kepala Divisi |
| Nayu | Jurnalis multiplatform |
| Nuha | Jurnalis multiplatform |
| Aski | Jurnalis multiplatform |
| Resti | Reporter lapangan |
| Gigih | Reporter lapangan |

Tampilkan jabatan tersebut di direktori tim dan pemilih pelaksana agar Widi dapat membedakan penugasan. Untuk MVP, usulan akses dasar bagi kedua jabatan pelaksana mengikuti kepemilikan tugas dan pemberian akses per tugas. Kewenangan khusus untuk jabatan tertentu dapat ditambahkan jika alur redaksi memerlukannya. Nama dan jabatan merupakan data keanggotaan yang dapat diperbarui. Akun dan izin dikaitkan dengan identitas terdaftar.

**Hak dalam alur kerja**

| Pengguna | Pekerjaan yang diizinkan | Batas akses |
| --- | --- | --- |
| **Jurnalis multiplatform / reporter lapangan** | Ajukan liputan. Pada tugas miliknya, perbarui progres, laporkan hambatan, kirim bukti, tulis versi naskah, bagikan tugas dan kelola catatan narasumber. | Lihat tugas yang ditugaskan atau dibagikan kepadanya. Hak pelaksana berlaku untuk anggota yang ditunjuk pada tugas tersebut. |
| **Rekan penerima akses** | Baca tugas yang dibagikan, komentari tugas atau versi naskah, tandai selesai, atau buka kembali dengan alasan. | Hak ini berlaku per tugas. Progres, bukti, naskah, daftar penerima dan catatan narasumber dikelola oleh pelaksana atau Kepala divisi tugas. |
| **Penanggung jawab divisi / Kepala Divisi (Widi)** | Putuskan usulan, bagi pekerjaan, atur pelaksana dan jadwal, periksa bukti/naskah, catat publikasi, kelola target dan staf di divisinya. | Dapat membaca tugas serta rekap divisi lain dalam organisasi. Hak mengubah data dan membaca catatan narasumber terbatas pada divisinya. ACC naskah mensyaratkan pemeriksa berbeda dari pelaksana tugas dan penulis versi. |
| **Admin · Pengelola dashboard** (akun Google baku `timitpandanganjogja@gmail.com`) | Lihat ringkasan kerja dan aktivitas Widi serta anggota menurut pelaku di Beranda Admin. Kelola akses tim pada halaman yang sama. Buat atau ubah nama divisi, tunjuk Kepala, setujui profil editorial sesudah pemilik akun masuk dengan Google dan kelola status keanggotaan. | Peran administratif tidak memberikan hak ACC editorial atau akses ke catatan narasumber. |

Izin diperiksa oleh layanan pada setiap pembacaan dan perubahan. Beranda, pencarian, foto sumber, kalender, notifikasi, tautan langsung dan ekspor mengikuti izin yang sama. Hanya pelaksana tugas dan Kepala divisinya yang dapat membaca atau menyunting catatan narasumber terbatas.

## 4. Ruang kerja MVP

| Layar | Isi dan tindakan yang harus didukung |
| --- | --- |
| **Beranda** | Kepala melihat keputusan paling mendesak beserta tindakan untuk membukanya, lalu hambatan dan tenggat tim. Staf melihat satu tugas berikutnya dengan urutan prioritas revisi, terlambat, jatuh tempo hari ini, lalu tenggat terdekat. Tugas yang dibagikan terlihat di daftar tersendiri. Pilihan Hari ini, Pekan ini dan Bulan ini memakai waktu WIB. |
| **Liputan** | Tab **Usulan** memuat judul, alasan, pengusul, keputusan dan catatan Kepala. Tab **Proyek** menampilkan liputan, tugas yang dapat dilihat pengguna, PIC dan jumlah produk terbit dari jumlah yang direncanakan. Bila ada foto dari bukti reporter yang boleh diakses, buka sumber aslinya dari kartu. Kepala juga bisa membuat proyek langsung dari hasil rapat atau penugasan mendadak. |
| **Tugas** | Sediakan daftar dan pilihan Kanban untuk pekerjaan yang sama. Setiap baris memuat judul, PIC, tenggat, status dan tanda *Butuh bantuan* bila aktif. Dari detail, pengguna berwenang dapat mengatur alokasi, memperbarui progres, mengirim atau memeriksa bukti, berbagi akses, berkomentar, membuka versi naskah dan mengelola produk per kanal. |
| **Kalender terbit** | Pilih bulan atau tanggal untuk melihat produk dan kanalnya. Produk terjadwal memakai tanggal target, produk terbit menampilkan tanggal aktual. Pengguna dapat kembali ke tugas asal. Kepala dapat mengubah jadwal dan mencatat publikasi. |
| **Laporan** | Pilih rentang tanggal, cari berdasarkan judul, pelaksana atau liputan, saring status, buka tugas asal dan unduh CSV. Sajikan status pengerjaan, pemeriksaan hasil dan hambatan. Tampilkan target pekanan, satuan, angka target dan catatan capaian divisi. |

Dari header, pengguna dapat membuka notifikasi penugasan, berbagi, komentar, hambatan, tenggat lewat, pemeriksaan, revisi, pembukaan kembali dan terbit. Setiap pesan memiliki keadaan dibaca/belum dibaca dan tujuan yang diperiksa kembali saat dibuka. Pengelolaan divisi, pendaftaran staf dan penonaktifan anggota tersedia sesuai peran. Tugas aktif milik anggota yang dinonaktifkan ditandai untuk dialihkan.

## 5. Alur kerja dan aturan produk

**Usulan dan penugasan.** Jurnalis multiplatform, reporter lapangan atau Kepala mengajukan judul dan alasan. Kepala menyetujui atau menolak dengan catatan. Persetujuan menghasilkan tepat satu proyek yang tertaut ke usulan, termasuk ketika tindakan terkirim ulang. Kepala juga dapat membuat proyek langsung. Proyek yang belum memiliki tugas menampilkan tindakan *Buat penugasan*. Selanjutnya Kepala dapat menambahkan beberapa tugas ke proyek, masing-masing dengan satu pelaksana, hasil yang diminta dan tenggat. Satu tugas boleh dialokasikan ke beberapa tanggal. Perubahan PIC atau tenggat menyimpan alasan, pelaku dan waktu.

**Pekerjaan lapangan.** Pelaksana dapat memulai tugas, mencatat progres, meminta bantuan dan menyerahkan hasil berulang kali. Tiap kiriman menyimpan ringkasan dan satu tautan HTTPS opsional. Kepala dapat menerima hasil atau meminta perbaikan. Pemberian akses hanya kepada staf aktif sedivisi dan dapat dicabut per tugas. Komentar dapat ditujukan ke tugas atau ke versi naskah tertentu. Pembukaan kembali tugas memerlukan alasan yang tersimpan di riwayat.

**Empat keputusan yang harus bisa dibedakan di layar.**

| Kejadian | Dampak pada pekerjaan |
| --- | --- |
| **Tugas selesai** | Pelaksana, Kepala atau rekan penerima akses mencatat pekerjaan selesai. Hambatan dan riwayat pengerjaan sebelumnya tetap dapat ditelusuri. |
| **Bukti diterima** | Kepala mencatat hasil pemeriksaan terhadap kiriman tertentu. Reporter dapat membuka catatan perbaikan dan mengirim hasil berikutnya. |
| **Naskah disetujui (ACC)** | Pelaksana atau Kepala menyimpan naskah berformat sebagai versi. Versi terbaru dapat dikirim untuk diperiksa. Kepala yang memenuhi syarat memberi ACC atau meminta revisi dengan catatan. Versi lama, komentar dan keputusannya tetap terbaca. Versi baru memerlukan pemeriksaan baru. |
| **Produk terbit** | Setelah tayang di kanal, Kepala mencatat tanggal aktual dan URL HTTPS pada produk bersangkutan. Agenda mencatat publikasi yang telah dilakukan tim. |

**Publikasi per kanal.** Satu tugas dapat menghasilkan beberapa produk di Website, Kumparan, Instagram, TikTok dan Threads. Tiap produk menyimpan judul, format, kanal, versi naskah dan tanggal target. Produk boleh dijadwalkan sebelum ACC. Produk berstatus *Siap terbit* ketika merujuk ke versi terbaru yang disetujui. Untuk mencatat *Terbit*, versi itu harus masih berlaku, URL harus tersedia, dan tanggal aktual paling lambat hari ini WIB. Produk yang sudah tayang menyimpan versi, tanggal dan URL yang dipakai saat tayang. Perubahan pada produk lain tidak mengubah riwayat tersebut.

**Rekap.** Sebuah tugas masuk laporan bila tenggat atau salah satu alokasi kerjanya jatuh dalam rentang tanggal yang dipilih, termasuk kedua tanggal batas. Hitung satu baris per tugas. Kolom status menampilkan kondisi saat laporan dibuka. CSV mengikuti izin, rentang, pencarian, dan filter yang tampil di daftar. Jumlah produk terbit dihitung per produk berdasarkan tanggal terbit aktual. Pekan kerja pada agenda dihitung Senin–Minggu dalam zona Asia/Jakarta.

## 6. Arahan desain

- **Beranda Kepala** menonjolkan satu keputusan nyata, misalnya “Periksa naskah liputan pasar · versi 2”. Di bawahnya tampil antrean Aktif/Review dengan jumlah, nama pelaksana dan tenggat. Informasi pendukung muncul setelah daftar yang membutuhkan tindakan.
- **Beranda anggota** menempatkan tugas berikutnya dan tombol untuk membukanya di awal layar ponsel. Saat Resti bertugas di lapangan, tindakan yang ia perlukan bisa berupa *Laporkan hambatan* atau *Kirim bukti*. Saat Nayu menangani naskah, tindakan berikutnya bisa berupa *Kirim revisi*. Pilih tindakan berdasarkan tugas dan tahap pekerjaan anggota.
- **Acuan Studio** diterapkan lewat navigasi berikon dan berlabel, tipografi dengan hierarki yang jelas, permukaan putih, garis pemisah tipis dan aksen ungu untuk pilihan aktif. Pada desktop, pekerjaan utama dapat berdampingan dengan tenggat dan hambatan. Pada ponsel, urutkan dalam satu kolom. Foto liputan memakai sisi kiri kartu pada layar lebar dan bagian atas pada ponsel.
- **Keadaan yang perlu dirancang** mencakup hari tanpa tugas, usulan menunggu keputusan, produk terjadwal tanpa ACC, foto gagal dimuat, pengiriman gagal dan akses dicabut. Tampilkan konfirmasi setelah data tersimpan, pertahankan isian saat gagal, dan sediakan tindakan lewat tombol atau formulir bagi pengguna keyboard dan layar sentuh.

## 7. Skenario penerimaan

**Contoh penugasan untuk pengujian.** Widi menyetujui liputan pasar. Resti mendapat tugas wawancara dan berbagi akses ke tugas itu dengan Nayu. Nayu mendapat tugas kedua untuk menyiapkan naskah dan bahan publikasi Website serta Instagram. Ia bisa membuka bahan yang dibagikan Resti dan mengirim naskahnya sendiri untuk diperiksa Widi. Contoh ini dapat dijalankan dengan akun sintetis dari tiga jabatan dan data liputan rekaan.

| Uji | Kondisi dan hasil yang diharapkan |
| --- | --- |
| **1 · Kemandirian** | Dari checkout bersih branch baru, siapkan lingkungan uji dengan sumber aplikasi baru, konfigurasi sendiri dan penyimpanan kosong. Direktori aplikasi Redaksi lama serta layanan Redaksi lama dan Studio tidak tersedia di lingkungan itu. Instalasi, build dan pengujian melalui Bun berhasil. Buka alamat Redaksi langsung. Reporter dan Kepala memakai akun uji baru dalam dua sesi untuk menyelesaikan alur usulan sampai publikasi dan laporan. Setelah muat ulang, hasil keduanya tetap tersedia. |
| **2 · Akses dan pembagian tugas** | Pengguna baru berhasil masuk melalui Google dan melihat status menunggu. Permintaan data kerja dari akun itu ditolak. Sesudah pengelola menetapkan profilnya, anggota dapat membuka ruang kerja sesuai peran. Kepala membuat liputan langsung dari rapat dan menugaskan reporter. Tugas muncul di beranda reporter. Saat keanggotaan reporter dinonaktifkan, akses berhenti dan tugas aktif muncul untuk dialihkan. |
| **3 · Usulan dan hambatan** | Persetujuan yang terkirim dua kali menghasilkan satu proyek. Usulan yang ditolak menyimpan catatan Kepala. Dari ponsel reporter menandai hambatan pada tugas liputan. Kepala dapat membuka tugas yang sama dari beranda dan melihat penjelasannya. |
| **4 · Akses rekan** | Rekan yang diberi akses dapat berkomentar dan membuka kembali tugas selesai dengan alasan. Ia tidak dapat membaca catatan narasumber atau mengubah naskah. Setelah akses dicabut, tautan langsung dan notifikasi lama tidak lagi membuka isi tugas. |
| **5 · Pemeriksaan** | Reporter mengirim bukti dan versi pertama naskah. Kepala menerima bukti, tetapi meminta revisi naskah. Keduanya terlihat sebagai keputusan tersendiri. Kepala yang menjadi pelaksana atau penulis versi tidak dapat memberi ACC atas versi tersebut. Kepala yang memenuhi syarat dapat menyetujui versi kedua. |
| **6 · Dua kanal, dua hasil** | Kepala menjadwalkan artikel Website dan video Instagram dari versi kedua sebelum ACC. Keduanya menjadi *Siap terbit* setelah versi itu disetujui. Kepala mencatat artikel tayang. Video tetap *Siap terbit*. Saat versi ketiga disimpan, video kembali *Terjadwal* sampai ditautkan ke versi ketiga yang mendapat ACC. Artikel tetap menunjukkan versi kedua, tanggal aktual dan tautan aslinya. Pencatatan tayang ditolak untuk versi yang belum disetujui, URL kosong atau tanggal masa depan. |
| **7 · Laporan mingguan** | Tugas dengan alokasi Senin dan Selasa serta tenggat Rabu menghasilkan satu baris dalam laporan pekan itu. Setelah Kepala menyaring status dan mencari nama reporter, daftar dan CSV memuat tugas yang sama. Baris laporan membuka tugas asal. |
| **8 · Susunan tim dan lingkup pekerjaan** | Direktori menampilkan enam anggota dengan jabatan pada bagian 3. Dalam contoh di atas, Nayu dapat menyunting naskah pada tugas miliknya dan hanya memiliki hak rekan pada tugas wawancara Resti. Nuha, Aski dan Gigih baru memperoleh akses ke salah satu tugas itu jika ditugaskan atau menerima akses. |

## 8. Prioritas sesudah alur inti

| Kelompok | Posisi dalam perancangan |
| --- | --- |
| **Pendalaman fitur yang pernah tersedia** | Perencana mingguan seret-lepas, pengelompokan jenis liputan, beberapa tautan bukti per kiriman, modul rapat dan tindak lanjut, serta personalisasi profil dapat diprioritaskan setelah skenario MVP terpenuhi. Versi pertama sudah dapat mencatat keputusan rapat sebagai penugasan. |
| **Gagasan pengembangan** | Penyuntingan serentak, chat langsung, Gantt, transkrip wawancara, KPI historis dan peran Manager di atas Kepala Divisi membutuhkan keputusan produk tersendiri. |
| **Keputusan saat memulai branch** | Nama dan titik awal branch, lokasi aplikasi, framework, penyimpanan serta cara menyiapkan admin pertama. Kebutuhan izin tambahan per jabatan dan siapa yang berwenang memeriksa jika Widi menjadi penulis atau pelaksana masih terbuka. Dalam MVP, ACC untuk pekerjaan sendiri ditolak. |
| **Keputusan sebelum rilis tim** | Kebutuhan membawa akun atau riwayat lama, pemetaan hak bila ada impor, alamat rilis dan waktu mengarahkan portal ke aplikasi baru. Uji kemandirian dapat dilakukan sebelum keputusan rilis ini. |
```

</details>

### 5. docs/catatan/2026-11-30-halaman-liputan.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-halaman-liputan.md). Sidik isi: 333a2b08e98e.

<details>
<summary>Halaman Liputan</summary>

```markdown
# Halaman Liputan

Pengguna meminta anggota dapat mengajukan liputan dan Widi dapat menyetujui atau menolaknya sesuai PRD. Pada pratinjau lokal, anggota mengisi judul dan alasan, Widi memberi keputusan dengan catatan, dan usulan yang disetujui menghasilkan satu proyek terkait. Penyimpanan IndexedDB berlaku per browser dan asal web, dengan pembaruan antartab.
```

</details>

### 6. docs/catatan/2026-11-30-kalender-terbit.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-kalender-terbit.md). Sidik isi: 3d11844b0654.

<details>
<summary>Kalender terbit</summary>

```markdown
# Kalender terbit

Pengguna meminta Widi dan anggota melihat produk per kanal dan membuka tugas asal dari kalender. Kalender memakai tanggal target sampai produk terbit, kemudian tanggal tayang aktual. Pilihan bulan, tanggal dan kanal mengikuti akses tugas profil aktif. Widi dapat mengubah publikasi melalui detail tugas dari kalender.
```

</details>

### 7. docs/catatan/2026-11-30-laporan-mingguan.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-laporan-mingguan.md). Sidik isi: 8ef6f37a396d.

<details>
<summary>Laporan mingguan</summary>

```markdown
# Laporan mingguan

Widi meminta pilihan rentang, pencarian dan filter tugas, rekap produk terbit dan unduhan CSV. Laporan memakai tenggat atau alokasi untuk memilih tugas serta tanggal tayang aktual untuk memilih produk. Pencarian dan status berlaku pada tugas asal di kedua daftar. CSV memuat kedua daftar dan target pekanan divisi dalam rentang terpilih. Widi dapat mengisi tanggal kerja saat menugaskan dan mencatat target, satuan serta capaian per pekan.

Pengguna menilai jarak antara tanggal dan judul beranda terlalu rapat dan meminta jarak diperlebar pada menu lain. Header bersama kini memakai jarak 16 piksel di semua ukuran layar.
```

</details>

### 8. docs/catatan/2026-11-30-pengumpulan-hasil.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-pengumpulan-hasil.md). Sidik isi: 26752ca76ae3.

<details>
<summary>Pengumpulan hasil tugas</summary>

```markdown
# Pengumpulan hasil tugas

Pengguna meminta anggota mengirim hasil dari beranda dan Widi meninjau, menyetujui atau meminta revisi. Setiap kiriman menyimpan ringkasan, tautan HTTPS opsional, serta isi naskah bila ada. Keputusan dan catatan Widi melekat pada versi yang diperiksa. Kiriman proyek yang menunggu pemeriksaan masuk antrean meski tenggat berada di luar periode beranda. Data tetap disimpan di browser.
```

</details>

### 9. docs/catatan/2026-11-30-penugasan-liputan.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-penugasan-liputan.md). Sidik isi: c6bafd612e2c.

<details>
<summary>Penugasan proyek liputan</summary>

```markdown
# Penugasan proyek liputan

Pengguna meminta Widi memilih anggota, hasil yang diminta dan tenggat dari proyek yang disetujui, agar tugas muncul di beranda anggota tersebut. Penugasan disimpan bersama proyek di IndexedDB dan memakai detail tugas yang sama dengan beranda. Anggota melihat tugasnya, termasuk penugasan mendatang di luar periode terpilih. Tahap ini memakai profil dan penyimpanan lokal yang sama dengan halaman Liputan.
```

</details>

### 10. docs/catatan/2026-11-30-publikasi-per-kanal.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-publikasi-per-kanal.md). Sidik isi: 7b78db6c4981.

<details>
<summary>Publikasi per kanal</summary>

```markdown
# Publikasi per kanal

Pengguna meminta Widi menjadwalkan produk dari naskah yang disetujui dan mencatat tanggal serta tautan tayang tiap kanal. Di detail tugas naskah, Widi dapat menyiapkan produk sebelum ACC sesuai PRD. Pencatatan terbit memerlukan versi terbaru yang sudah ACC. Setiap produk menyimpan jadwal dan riwayat terbitnya sendiri.
```

</details>

### 11. docs/catatan/2026-11-30-repository-ruang-redaksi.md

Sumber: [buka dokumen asli](docs/catatan/2026-11-30-repository-ruang-redaksi.md). Sidik isi: d643d14e703f.

<details>
<summary>Repository Ruang Redaksi</summary>

```markdown
# Repository Ruang Redaksi

Pengguna meminta repository baru dari folder manajerial-pj-redaksi dan memilih GitHub privat di akun Naminaths. Agen menyiapkan branch main dengan riwayat baru dari sumber aplikasi, aset, tes dan PRD. Checkout sebelumnya termasuk perubahan lokal diarsipkan terpisah.
```

</details>

### 12. docs/catatan/2026-12-03-filter-laporan-mingguan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-filter-laporan-mingguan.md). Sidik isi: e6a02ea973f7.

<details>
<summary>Tata letak filter Laporan mingguan</summary>

```markdown
# Tata letak filter Laporan mingguan

Pengguna meminta Dari tanggal, Sampai tanggal, Cari tugas, dan Status tugas sejajar dalam satu baris di desktop serta menyesuaikan ukuran layar HP. Grid mengikuti lebar panel dan beralih dari empat kolom ke dua kolom hingga satu kolom saat ruang menyempit.

Pengguna meminta tombol Pekan ini dan Unduh CSV sejajar di kanan bawah filter pada desktop. Pada panel sempit, kedua tombol tampil berdampingan dengan lebar sama.

Pengguna meminta ruang kosong di bawah filter dipadatkan dan menyarankan kartu asimetris. Saat panel cukup lebar, bidang filter berakhir di bawah isian dan hanya sisi kanan yang memanjang untuk kedua tombol. Pada panel sempit, filter dan tombol tetap berada dalam satu kartu.

Pengguna meminta kartu Tugas ikut dibuat asimetris agar judulnya naik dan sejajar dengan tombol Pekan ini dan Unduh CSV. Pada panel lebar, judul dan tombol berbagi baris, lalu daftar tugas membentang penuh di bawahnya. Pada panel sempit, judul dan daftar tugas mengikuti filter secara vertikal.

Pengguna meminta daftar Tugas lebih ringkas dengan judul, pelaksana, tenggat dan status sejajar di desktop, serta meminta padding judul Tugas dirapikan. Daftar sekarang memakai empat kolom dengan judul dan nama liputan di kolom pertama. Di panel sempit, setiap tugas tampil dalam susunan bertumpuk. Status pemeriksaan yang sama ditampilkan sekali, sementara rincian hambatan dapat dibuka dari baris tugas.

Pengguna meminta daftar Produk terbit memakai tata letak yang sama dengan daftar Tugas. Di desktop, judul, kanal, tanggal tayang aktual dan tugas asal tampil dalam empat kolom. Di HP, kanal dan tanggal berada di bawah judul, diikuti tautan ke detail tugas asal.
```

</details>

### 13. docs/catatan/2026-12-03-komponen-shadcn.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-komponen-shadcn.md). Sidik isi: a7333c093548.

<details>
<summary>Komponen antarmuka Ruang Redaksi</summary>

```markdown
# Komponen antarmuka Ruang Redaksi

Pengguna meminta shadcn/ui diterapkan pada dashboard. Tampilan tetap bersih dan sederhana seperti dashboard Studio, ikon tetap memakai Lucide React, dan fitur yang sudah tersedia tetap berjalan.

Komponen Button, Badge, Input, Textarea dan Native Select dari registry shadcn/ui dipakai pada beranda, header, formulir liputan, detail tugas, publikasi, kalender, laporan dan notifikasi sesuai kebutuhan masing-masing. Tailwind CSS 4 dikompilasi dengan plugin Vite. Tema mengikuti warna dashboard dan komponen tetap memakai font Source Sans 3. CSS halaman mempertahankan tata letak dan jarak tanggal ke judul. Dialog native tetap menangani perilaku keyboard.

Pengujian browser memeriksa alur usulan hingga publikasi, filter laporan, CSV, kalender, pembacaan notifikasi dan pergantian profil. Verifikasi ponsel dan desktop juga mencakup jarak header dan luapan horizontal.
```

</details>

### 14. docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-notifikasi-dan-pengingat-reporter.md). Sidik isi: ea0449511c99.

<details>
<summary>Notifikasi dan pengingat penugasan reporter</summary>

```markdown
# Notifikasi dan pengingat penugasan reporter

Pengguna meminta Widi dan anggota membuka notifikasi penugasan, kiriman hasil, revisi dan publikasi dari header, menandainya dibaca serta membuka tugas terkait. Pengguna juga meminta Google Kalender mengingatkan reporter atas penugasannya dan mengonfirmasi bahwa Ruang Redaksi belum memiliki OAuth Client ID.

Lonceng menampilkan pesan sesuai profil dan akses tugas. Status baca disimpan per pesan dan profil di browser. Pembukaan pesan proyek memeriksa kembali akses pada data proyek terbaru. Dalam uji dua profil, Resti membaca penugasan, memuat ulang, membuka tugas dan menyerahkan hasil. Widi membuka kiriman dari notifikasi dan meminta revisi yang diterima Resti.

Untuk proyek dengan tenggat mendatang, Resti dan Gigih dapat membuka acara siap isi dari tugas masing-masing, mengatur pengingat, lalu menyimpannya di Google Kalender. Acara memakai tenggat dan waktu WIB. Implementasi awal menggunakan satu pengingat 30 menit sebelum tenggat. Setelah Client ID tersedia, jalur sinkronisasi atas persetujuan reporter dapat mengirim tenggat mendatang selagi profil terbuka dan izin sesi berlaku. Panggilan Calendar API diuji dengan respons simulasi. Konfigurasi dan batas penyimpanan lokal dijelaskan di [panduan Google Kalender](../google-kalender-reporter.md).

Pengguna mengganti pengingat 30 menit dengan tiga pengingat Google Kalender untuk setiap penugasan reporter, masing-masing 24 jam, 12 jam, dan 1 jam sebelum tenggat. Pengguna juga meminta konfigurasi OAuth untuk Ruang Redaksi. Pembuatan Client ID dan pengujian pengingat pada akun Google reporter masih perlu diverifikasi.

Pengguna mengonfirmasi penggunaan Helium. Proyek Google Cloud bernama Ruang Redaksi sudah dibuat menggunakan akun tim IT. Pada tahap ini Client ID OAuth belum terbit dan pengujian pengingat pada kalender reporter masih menunggu konfigurasi tersebut.

Pengguna mengizinkan penerimaan kebijakan OAuth Google. Setelah kebijakan diterima, Google Cloud mengonfirmasi pembuatan klien web OAuth Ruang Redaksi untuk origin lokal http://127.0.0.1:4473 dan http://localhost:4473. Pengguna meminta penambahan akun penguji ditunda. Pembuatan klien selesai, sedangkan verifikasi koneksi aplikasi dan pengiriman acara ke kalender reporter berlangsung terpisah.
```

</details>

### 15. docs/catatan/2026-12-03-periode-agenda.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-periode-agenda.md). Sidik isi: a278b791daf8.

<details>
<summary>Periode agenda beranda</summary>

```markdown
# Periode agenda beranda

Pengguna menyampaikan bahwa fungsi Hari ini, Pekan ini, dan Bulan ini membingungkan serta hasilnya terasa sama. Sebelumnya beranda memasukkan sebagian tugas proyek ke antrean di semua periode dan belum mempertimbangkan tanggal kerja.

Beranda kini menampilkan rentang tanggal dan jumlah tugas yang dapat dilihat profil aktif. Agenda memakai tanggal kerja atau tenggat, dengan kedua batas termasuk. Pekan berjalan Senin sampai Minggu dan bulan mengikuti kalender WIB. Tugas yang memiliki beberapa tanggal cocok hanya masuk sekali. Tugas selesai dapat dilihat dari antrean. Penugasan terbuka di luar periode dan pekerjaan yang lewat tenggat tetap dapat dibuka dari daftar terpisah. Aturan ini menggantikan pencampuran review dan revisi luar periode ke dalam antrean periode terpilih.

## Rancangan navigasi tanggal

Pengguna meminta Widi dan anggota dapat melihat hari, pekan dan bulan sebelumnya atau berikutnya, serta kembali ke periode saat ini. Pengguna menegaskan bahwa tanggal hanya menyaring jadwal kerja atau tenggat. Status tugas tetap yang terbaru, termasuk saat melihat agenda lama. Ketika berpindah tampilan, gunakan pekan atau bulan yang mencakup tanggal yang dipilih. Pengguna menyetujui rancangan tersebut untuk tahap tinjauan EGM. [Brief konsep](../../concepts_brief.md)

## Implementasi navigasi

Pengguna menyetujui penggunaan hari terakhir pada bulan yang lebih pendek serta pemulihan tanggal asal saat tersedia. Beranda Widi dan anggota memakai pilihan Hari, Pekan, dan Bulan, panah maju/mundur, dan tombol kembali ke periode berjalan. Beralih tampilan memakai tanggal yang sedang dijelajahi. Kembali ke periode berjalan memakai hari ini di WIB. Tanggal jelajah terpisah dari tanggal yang dipakai untuk memuat pekerjaan dan menentukan status terlambat.
```

</details>

### 16. docs/catatan/2026-12-03-sapaan-beranda.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-sapaan-beranda.md). Sidik isi: f9a0c6e3645a.

<details>
<summary>Sapaan beranda</summary>

```markdown
# Sapaan beranda

Pengguna meminta judul beranda menyapa nama akun aktif sesuai waktu lokal. Sapaan memakai jam perangkat dan diperbarui selama halaman terbuka serta saat jendela kembali aktif. Batas yang dipilih untuk pagi adalah 04.00, siang 11.00, sore 15.00 dan malam 18.00. Agenda menggunakan aturan WIB yang sudah ada.
```

</details>

### 17. docs/catatan/2026-12-03-sidebar-desktop.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-03-sidebar-desktop.md). Sidik isi: e5184cd0c67d.

<details>
<summary>Label menu sidebar desktop</summary>

```markdown
# Label menu sidebar desktop

Pengguna meminta label Laporan mingguan tetap horizontal setelah dipilih di desktop. Label navigasi pada sidebar desktop ditampilkan dalam satu baris, termasuk saat menu aktif.
```

</details>

### 18. docs/catatan/2026-12-04-daftar-target-pekanan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-04-daftar-target-pekanan.md). Sidik isi: c75a0838b47e.

<details>
<summary>Daftar target pekanan divisi</summary>

```markdown
# Daftar target pekanan divisi

Pengguna meminta pekan, nama target, jumlah, satuan dan catatan capaian sejajar di desktop serta menyesuaikan lebar HP. Daftar memakai lima kolom. Pada panel sempit, pekan dan nama target berada di baris pertama, jumlah dan satuan di bawahnya, lalu catatan capaian memakai lebar penuh.
```

</details>

### 19. docs/catatan/2026-12-04-tampilan-kalender-terbit.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-04-tampilan-kalender-terbit.md). Sidik isi: 9763098528e0.

<details>
<summary>Tampilan kartu Kalender terbit</summary>

```markdown
# Tampilan kartu Kalender terbit

Pengguna meminta kartu Kalender terbit dirapikan dengan panduan UI. Judul bulan dan panah berada dalam satu kelompok, filter kanal memiliki ruang tersendiri, dan tanggal tampil dalam kisi kalender. Hari ini, tanggal terpilih dan jumlah produk menggunakan penanda yang berbeda. Panel hasil menampilkan nama bulan yang sedang dibuka.
```

</details>

### 20. docs/catatan/2026-12-07-emoji-sapaan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-emoji-sapaan.md). Sidik isi: 1dd6e46dc424.

<details>
<summary>Emoji sapaan beranda</summary>

```markdown
# Emoji sapaan beranda

Pengguna meminta emoji yang menggambarkan pagi, siang, sore, dan malam pada sapaan beranda. Sapaan menampilkan matahari terbit, matahari, matahari terbenam, atau bulan sabit sesuai jam lokal perangkat.

Pengguna mengoreksi posisi emoji. Emoji kini mengikuti kata waktu sebelum nama pengguna, seperti pada sapaan Selamat siang dengan emoji matahari sebelum koma.
```

</details>

### 21. docs/catatan/2026-12-07-kartu-laporan-mingguan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-kartu-laporan-mingguan.md). Sidik isi: 81a500cb6b88.

<details>
<summary>Kartu filter dan Tugas di Laporan mingguan</summary>

```markdown
# Kartu filter dan Tugas di Laporan mingguan

## Permintaan pengguna

Pengguna menandai dua bagian di Laporan mingguan. Ia meminta tombol Pekan ini dan Unduh CSV digabungkan dengan kartu yang berisi isian tanggal, pencarian, dan status. Ia juga meminta bagian Tugas kembali berbentuk kotak.

## Implementasi

Filter dan kedua tombol berada dalam satu kartu. Pada desktop, empat isian sejajar dan tombol berada di kanan bawah kartu. Pada HP, isian menyesuaikan lebar panel dan kedua tombol berdampingan. Kartu Tugas berbentuk persegi panjang dengan judul dan tabel dalam batas yang sama. Koreksi ini menggantikan tata letak asimetris dalam [catatan filter sebelumnya](2026-12-03-filter-laporan-mingguan.md).

## Verifikasi

Tata letak diperiksa di Chrome pada lebar 320, 390, 999, dan 1440 piksel. Uji mencakup pengaturan rentang, tombol Pekan ini, pencarian, filter status, unduhan CSV, dan pembukaan detail tugas. Dua puluh tes Bun dan build produksi lulus.

## Peninjauan seluruh halaman

Pengguna meminta design-taste-frontend untuk merapikan Laporan mingguan Widi dengan tema gradasi dan susunan kartu yang sudah dipilih.

Tepi dan jarak kartu diselaraskan. Tombol Pekan ini dan Unduh CSV berada bersama isian dalam kartu filter. Tabel Tugas, Produk terbit, dan Target pekanan memakai kepala tabel serta jarak yang konsisten. Tugas memakai label status dan tata letak yang merapatkan pelaksana, tenggat, serta status di HP dengan ruang yang cukup. Perataan judul dan teks petunjuk pencarian dikoreksi lewat pemeriksaan visual di lebar 390 piksel.

Tombol Atur target ditempatkan dekat judul kartu, dengan tanggal berformat Indonesia. Formulir terbuka di dalam kartu Target pekanan. Fokus keyboard menuju isian nama target saat dibuka dan kembali ke tombol saat ditutup. Pesan untuk rentang tanggal yang keliru berada di kartu filter.

Uji Chrome dengan data contoh pada lebar 320, 390, 768, 820, 999, 1024, dan 1440 piksel mencakup tabel dan formulir. Filter, reset pekan, hambatan, tautan publikasi, pembukaan tugas asal, simpan dan batal edit target, serta isi unduhan CSV berhasil diuji. Dua puluh tes dan build Bun lulus. Pemeriksaan performa build lokal pada 390 dan 1440 piksel lulus.

Pemeriksaan design-taste-frontend atas luapan layar, area sentuh, fokus, dan kontras teks lulus. Audit tetap menandai kriteria halaman pemasaran seperti bagian pembuka satu layar dan struktur navigasi pemasaran.
```

</details>

### 22. docs/catatan/2026-12-07-peringatan-antrean-tugas.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-peringatan-antrean-tugas.md). Sidik isi: f8728b8fb1dd.

<details>
<summary>Peringatan dalam antrean tugas</summary>

```markdown
# Peringatan dalam antrean tugas

Pengguna meminta peringatan Butuh bantuan sejajar dengan teks di sebelahnya pada baris antrean. Ikon tampil sejajar dengan teks peringatan, dan tulisan mengikuti garis dasar nama pelaksana serta tenggat ketika tampil pada baris yang sama.

Pengguna meminta peringatan Lewat tenggat mengikuti tata letak Butuh bantuan. Peringatan memakai ikon jam dengan ukuran yang sama, mengikuti garis dasar metadata dan tetap utuh saat berpindah baris di HP.

## Perapian Antrean tugas dan Tugas saya

Pengguna meminta design-taste-frontend untuk meninjau dan merapikan Antrean tugas Widi serta Tugas saya milik anggota. Tema gradasi yang sudah disetujui dipakai di desktop dan HP.

Kepala kartu menampilkan periode agenda dan pemilih Aktif, Review, serta Selesai dengan jumlah tugas. Pemilih bersegmen menggantikan tab bergaris bawah. Baris menampilkan judul, nama liputan, tenggat dan status. Antrean Widi juga menampilkan nama pelaksana. Pada kartu sempit, status turun ke bawah metadata, dan setiap peringatan dapat berpindah baris sebagai satu kesatuan. Tautan langsung ke daftar menggulir setelah kartu agenda tersedia.

Uji Chrome memakai data uji terpisah dengan judul panjang, jadwal kerja yang berbeda dari tenggat, dan kedua peringatan pada satu tugas. Antrean Widi dan Tugas saya anggota diperiksa pada 320, 390, 430, 768, 820, 999, 1024, dan 1440 piksel. Uji mencakup filter dan jumlahnya, pergantian periode, tugas pribadi dan dibagikan, pembukaan detail, fokus keyboard, serta tautan langsung. Dua puluh tes Bun dan build produksi lulus.

Pemeriksaan design-taste-frontend untuk kedua profil lulus pada area sentuh, luapan horizontal, dan fokus. Audit menandai penataan hero halaman pemasaran serta ruang kosong di kanan label status yang ringkas pada HP. Ringkasan periode memakai warna tinta tema setelah pemeriksaan menemukan kontras 6,34:1 di profil anggota. Kontras warna baru pada latar putih adalah 13,70:1. Uji performa mencatat peringatan beban CPU dan ukuran foto pada Beranda.
```

</details>

### 23. docs/catatan/2026-12-07-rapikan-beranda.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-rapikan-beranda.md). Sidik isi: 53c657600b15.

<details>
<summary>Tinjauan tata letak beranda</summary>

```markdown
# Tinjauan tata letak beranda

Pengguna meminta peninjauan dan perapian beranda Widi dan anggota memakai design-taste-frontend dengan gradasi yang sudah disetujui. Pemilih Hari, Pekan, Bulan dan panah tanggal kini berada pada satu panel agenda. Di desktop, foto prioritas dan panel tenggat memakai batas kolom yang sama. Di HP, tindakan tugas tampil sebelum foto, dan status berada di bawah metadata tugas. Kredit foto dipindah ke bagian bawah beranda.

Tinjauan browser menemukan tombol menu dan lonceng berukuran kurang dari 44 piksel. Area sentuh keduanya diperbesar menjadi 44 piksel, dan tombol menu menyatakan status buka kepada pembaca layar.
```

</details>

### 24. docs/catatan/2026-12-07-rapikan-kalender-terbit.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-rapikan-kalender-terbit.md). Sidik isi: 6b4869c56302.

<details>
<summary>Tinjauan tata letak Kalender terbit</summary>

```markdown
# Tinjauan tata letak Kalender terbit

## Permintaan pengguna

Pengguna meminta peninjauan dan perapian Kalender terbit untuk Widi dan anggota dengan design-taste-frontend. Tema gradasi yang sudah disetujui menjadi acuan untuk tampilan desktop dan HP.

## Implementasi

Kisi tanggal dan daftar produk tampil berdampingan mulai lebar layar 1200 piksel. Pada layar yang lebih sempit, panel daftar produk berada di bawah kalender. Kepala kartu memakai gradasi tema bawaan untuk menyatukan navigasi bulan dan filter kanal. Filter mengisi ruang yang tersedia ketika kepala kartu menjadi dua baris.

Tanda hari ini, tanggal terpilih, dan jumlah produk dibedakan di kisi. Daftar hasil menampilkan jumlah produk serta penanda Terjadwal, Siap terbit, dan Terbit. Produk dikelompokkan menurut tanggal target atau tanggal tayang aktual. Tindakan Buka tugas tetap tersedia pada setiap baris produk sesuai akses profil.

## Verifikasi

Uji Chrome dengan profil terpisah mencakup pengelolaan jadwal dan tanggal tayang oleh Widi, penyaringan kanal, pemilihan tanggal dari keyboard, perpindahan bulan, akses Nayu dan Resti, serta pembukaan tugas asal. Uji tata letak dengan data pada lebar 320, 390, 768, 820, 999, 1024, 1199, 1200, dan 1440 piksel tidak menemukan luapan mendatar. Tinggi kontrol yang diuji minimal 44 piksel.

Hasil design-taste-frontend menandai 31 temuan aturan halaman pemasaran, termasuk hero satu layar, judul per bagian dan struktur navigasi satu baris. Pemeriksaan ukuran tombol, benturan elemen, luapan layar, nama kontrol dan kontras teks lulus. Dua puluh tes Bun dan build produksi lulus.

Pemeriksaan performa build lokal pada 1440 dan 390 piksel lulus. Halaman memuat sekitar 150 KiB dan lima permintaan pada pratinjau tanpa data uji, dengan pergeseran tata letak terukur 0.
```

</details>

### 25. docs/catatan/2026-12-07-rapikan-liputan.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-rapikan-liputan.md). Sidik isi: c2dc860d1c0a.

<details>
<summary>Tinjauan tata letak Liputan</summary>

```markdown
# Tinjauan tata letak Liputan

## Permintaan pengguna

Pengguna meminta peninjauan dan perapian halaman Liputan Widi dan anggota dengan design-taste-frontend. Tema gradasi yang sudah disetujui tetap dipakai. Tampilan harus rapi di desktop dan HP.

## Implementasi

Pemilih Usulan dan Proyek memakai gaya pemilih periode Beranda. Pemilih sejajar dengan Ajukan liputan di desktop dan mengisi baris tersendiri di HP. Judul usulan ditampilkan sebelum pengusul dan tanggal. Status dan tombol Tinjau usulan berada dalam satu kelompok. Catatan keputusan dibedakan secara visual dari alasan pengajuan.

Alur penugasan menempatkan tindakan di kepala bagian proyek. Jadwal dan tenggat berpasangan saat lebar mencukupi. Anggota dapat membuka detail dari baris tugas yang menampilkan pelaksana dan tenggat WIB. Penyesuaian memakai komponen shadcn/ui, ikon Lucide React, dan token tema yang tersedia.

## Verifikasi

Uji browser lokal memakai profil terpisah. Resti dapat mengajukan usulan, Widi menyetujui dan menolak usulan, dan Gigih membuka detail tugas yang diberikan Widi. Resti dapat membaca catatan keputusan. Proyek tampil sesuai pengusul dan penugasan. Pada lebar 320, 390, 768, 999, dan 1440 piksel, daftar dan formulir yang diuji tidak meluap mendatar dan kontrol berukuran minimal 44 piksel.

Pemeriksaan design-taste-frontend menemukan aturan halaman pemasaran yang masih terbuka, termasuk hero satu layar, navigasi yang simetris, dan tombol penutup. Pemeriksaan ukuran tombol, benturan elemen dan sapuan ukuran layar dalam laporan skill tidak menemukan masalah.
```

</details>

### 26. docs/catatan/2026-12-07-tema-dashboard.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-07-tema-dashboard.md). Sidik isi: 6182811ef5e7.

<details>
<summary>Pratinjau tema dashboard</summary>

```markdown
# Pratinjau tema dashboard

Pengguna meminta rancangan tema segar dengan gradasi dan tipografi yang nyaman dibaca, memakai panduan Web Interface Guidelines. Pratinjau bisa dibuka dengan parameter tema=segar. Gradasi mint, biru muda, dan lavender mengisi latar serta kartu prioritas. Panel kerja memakai permukaan terang, aksen teal gelap, dan Source Sans 3 dengan jarak baris yang lebih longgar. Tema tersedia sebagai pratinjau sesuai tahap rancangan.

Pengguna menyetujui tema pratinjau dan meminta tema menjadi bawaan untuk Widi serta anggota, termasuk tampilan HP. Tema kini dimuat dari alamat biasa dashboard dan pada semua halaman. Tautan pratinjau lama tetap membuka dashboard bertema sama.
```

</details>

### 27. docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-audit-fitur-ruang-redaksi.md). Sidik isi: 6224ae4f82d1.

<details>
<summary>Audit fitur Ruang Redaksi · 8 Desember 2026</summary>

```markdown
# Audit fitur Ruang Redaksi · 8 Desember 2026

**Permintaan pengguna.** Audit fitur Tim Redaksi dan rangkum fitur yang belum tersedia dan paling perlu ditambahkan. Ruang lingkupnya adalah repository mandiri, beranda Widi dan kelima anggota, serta alur pada [PRD v1.0](../PRD-dashboard-tim-redaksi.md). Urutan di bawah merupakan rekomendasi audit untuk penggunaan tim sehari-hari. Pengguna belum menetapkan urutan implementasi.

## Ringkasan untuk Widi

Alur usulan sampai publikasi dan rekap sudah bisa dicoba secara lokal. Hambatan terbesar untuk pemakaian tim adalah identitas dan penyimpanan. Dalam pengujian, usulan Resti tidak muncul di sesi browser Widi yang terpisah. Ketika beralih ke profil Widi di penyimpanan yang sama, usulan langsung bisa diputuskan dan dijadikan penugasan. Ada pula perbedaan penting antara menerima hasil dan menyelesaikan pekerjaan. Laporan menampilkan tugas uji sebagai **Aktif · Hasil diterima**. Saat ini tidak ada tindakan untuk menutup tugas tersebut.

## Inventaris fitur

| Area | Sudah tersedia pada pratinjau | Kekurangan dan dampak |
| --- | --- | --- |
| Akun, peran dan divisi | Pemilih enam profil menampilkan jabatan. Antarmuka membedakan Widi, pelaksana dan rekan dengan akses baca. | Belum ada login Google untuk aplikasi, sesi terverifikasi, pemeriksaan izin di server, atau pengelolaan divisi/staf oleh admin. Nama dan jabatan ditetapkan dalam kode. Penonaktifan akun, daftar tugas yang harus dialihkan, dan lingkup baca lintas divisi dalam PRD belum tersedia. |
| Data bersama | Usulan serta proyek tersimpan di IndexedDB. Agenda contoh, target pekanan dan penanda notifikasi dibaca memakai penyimpanan lokal. Proyek dapat dibuka kembali di browser yang sama. | Dua profil browser terpisah tidak berbagi pekerjaan. Tugas contoh yang dibuat relatif terhadap hari berjalan ikut menjadi masukan agenda dan laporan. Dibutuhkan ruang kerja tim yang dapat dimulai kosong, data persisten, dan data contoh khusus pratinjau. |
| Beranda, antrean, tenggat dan hambatan | Prioritas, Hari/Pekan/Bulan, navigasi tanggal, status terbaru, daftar pribadi/tim, tenggat, hambatan, dan tugas di luar periode. Anggota bisa mencatat progres dan hambatan. Pelaksana atau Widi bisa menandai hambatan teratasi. | Lewat tenggat baru ditandai setelah tanggal berganti. Tugas pukul 09.00 masih dihitung jatuh tempo hari ini pada pukul 11.00 WIB. Pilihan Kanban belum tersedia. |
| Usulan dan proyek Liputan | Anggota atau Widi mengajukan judul dan alasan. Widi menyetujui atau menolak dengan catatan. Persetujuan berulang yang sama menghasilkan satu proyek. Proyek menampilkan penugasan, pelaksana, dan jumlah produk terbit dari yang direncanakan. | Widi belum bisa membuat proyek langsung dari rapat. Foto yang muncul di beranda berasal dari aset contoh. Belum ada foto pada kartu proyek yang merujuk ke bukti reporter dan mengikuti hak aksesnya. |
| Penugasan | Widi dapat memberi beberapa tugas per proyek, memilih satu anggota per tugas, hasil yang diminta, jenis, tenggat WIB, dan beberapa tanggal kerja. Tugas muncul pada agenda pelaksana. | Sesudah disimpan, PIC, tenggat dan alokasi belum dapat dikoreksi dengan alasan, nama pengubah, dan waktu. Perubahan jadwal produk sudah tersedia terpisah. |
| Hasil dan pemeriksaan | Pelaksana mengirim ringkasan, satu tautan HTTPS opsional, dan teks naskah jika relevan. Riwayat versi menyimpan keputusan Widi. Hasil lapangan dapat diterima, naskah dapat diberi ACC, dan keduanya dapat diminta revisi. | Belum ada tindakan menyelesaikan atau membuka kembali tugas dengan alasan. Bukti dan naskah belum dapat diberi keputusan independen dalam satu tugas. Editor masih berupa teks biasa saat mengirim. Draf naskah berformat dan penulisan oleh Kepala dengan pemeriksa berbeda belum didukung. |
| Berbagi dan bahan liputan | Tugas contoh yang sudah dibagikan dapat dibaca rekan di bagian Dibagikan. | Pada tugas baru, pelaksana belum bisa memberi atau mencabut akses, berkomentar pada tugas/versi, atau mengelola catatan narasumber terbatas. Contohnya, Resti belum bisa memberi Nayu akses ke hasil wawancara sambil membatasi catatan narasumber bagi Resti dan Widi. |
| Publikasi per kanal | Widi bisa menjadwalkan Website, Kumparan, Instagram, TikTok dan Threads sebelum ACC, mengubah jadwal atau versi, lalu mencatat URL HTTPS dan tanggal tayang. Versi terbaru harus disetujui untuk mencatat tayang. Setiap produk yang terbit mempertahankan versinya. | Fungsi editorial inti tersedia di pratinjau. Penggunaan bersama bergantung pada data tim. Penerbitan otomatis ke CMS atau media sosial berada di luar alur pencatatan tayang yang diminta. |
| Kalender terbit | Pilih bulan, hari dan kanal. Produk terjadwal memakai tanggal target, produk terbit memakai tanggal aktual. Widi dan anggota dapat membuka tugas sesuai akses profil. | Kalender di perangkat lain belum memperoleh produk yang dicatat Widi. Model data bersama akan memperbaiki kalender dan laporan sekaligus. |
| Laporan mingguan, ekspor dan target | Widi mencari dan menyaring tugas, melihat pemeriksaan/hambatan, produk menurut tanggal tayang aktual, membuka tugas, mengelola target pekanan dan mengunduh CSV. Alokasi dan tenggat di pekan yang sama dihitung sekali per tugas. | Rekap operasional membutuhkan pemisahan data contoh dan status selesai yang dapat diubah. Saat ini tersedia satu target per pekan dengan catatan capaian manual. Beberapa target per kanal bisa menyusul jika dibutuhkan. |
| Notifikasi | Penugasan, kiriman, revisi, persetujuan dan publikasi memiliki pemberitahuan sesuai profil. Pesan bisa ditandai sudah dibaca dan membuka tugas asal dengan pengecekan akses lokal. | Lonceng belum memberi tahu pembagian akses, komentar, hambatan, lewat tenggat dan pembukaan kembali. Penanda dibaca belum mengikuti pengguna ke perangkat lain. |
| Google Kalender reporter | Client ID sudah dikonfigurasi untuk pratinjau lokal. Resti dan Gigih bisa menghubungkan kalender untuk tugas proyek miliknya. Pengiriman disiapkan dengan tiga pengingat, 24 jam, 12 jam, dan 1 jam sebelum tenggat. Tersedia juga unduhan acara kalender. | Pengiriman tugas baru bergantung pada profil reporter terbuka dan izin sesi aktif. Setelah acara tersimpan, pengingat ditangani Google. Pengiriman dan penerimaan nyata pada akun kedua reporter belum terverifikasi. |

## Urutan penambahan yang disarankan

| Urutan | Pekerjaan | Bukti siap dipakai |
| --- | --- | --- |
| 1 · Sebelum data redaksi asli dipakai | **Login Google terdaftar, data bersama dan hak akses server.** Siapkan cara mendaftarkan enam anggota, menonaktifkan akses dan memulai ruang kerja kosong. | Resti mengajukan dari HP, Widi melihat dan menugaskan dari laptop, lalu Resti melihat tugasnya setelah muat ulang. Anggota yang tidak berhak tidak bisa membuka tugas. CSV tim hanya memuat pekerjaan yang dicatat tim. |
| 2 · Sebelum mengandalkan rekap | **Selesaikan/buka kembali tugas dan koreksi penugasan.** Catat siapa yang mengubah PIC atau tenggat, kapan, serta alasannya. Periksa tenggat hingga menit WIB. | Setelah hasil diterima, tugas dapat ditutup dan muncul di filter Selesai. Buka kembali memerlukan alasan. Perubahan PIC muncul di agenda pemilik baru dan perubahan tenggat tercermin pada peringatan. |
| 3 · Sebelum serah terima reporter ke jurnalis | **Bagikan/cabut akses, komentar tugas atau versi, serta catatan narasumber terbatas.** | Resti berbagi bahan dengan Nayu. Nayu dapat membaca dan berkomentar. Catatan narasumber hanya terlihat bagi Resti dan Widi. Setelah akses dicabut, membuka tugas dari pemberitahuan lama juga ditolak. |
| 4 · Untuk tenggat dan hambatan di lapangan | **Lengkapi kejadian pada lonceng dan kirim penugasan ke Google Kalender di latar belakang.** Dahulukan notifikasi hambatan dan lewat tenggat. Uji integrasi pada akun Resti dan Gigih setelah keduanya diberi akses uji. | Widi mendapat pemberitahuan saat reporter meminta bantuan. Penugasan yang dibuat ketika dashboard reporter ditutup masuk sekali ke kalender yang benar. Perubahan tenggat memperbarui acara yang sama dengan ketiga pengingat. |

Sesudah alur di atas berjalan, lengkapi proyek langsung dari rapat, pemisahan keputusan bukti dan naskah dalam satu tugas, draf berformat, dan tampilan Kanban. Bila Widi akan menulis atau menjadi pelaksana, tim perlu menunjuk pemeriksa lain yang berhak memberi ACC. Chat, Gantt dan KPI historis tetap menjadi gagasan pengembangan dalam PRD.

## Verifikasi dan sumber

- Pada dua sesi browser terisolasi, usulan sintetis Resti tidak muncul di sesi Widi yang terpisah. Pada penyimpanan yang sama, pengujian berhasil melalui pengajuan, persetujuan, penugasan kembali ke Resti, kiriman hasil, penerimaan oleh Widi dan pencarian tugas itu di laporan.
- Dengan satu naskah contoh, produk Website diuji dari penjadwalan sebelum ACC, status Siap terbit setelah ACC, hingga pencatatan tayang. Kalender membuka tugas asal. Berkas CSV yang diunduh memuat produk dan tugas yang dicari serta menyaring tugas lain.
- Keenam profil membuka antrean yang sesuai. Pada profil Resti, status baca pesan bertahan setelah muat ulang, pesan membuka detail tugas dan halaman laporan Widi tidak tersedia lewat navigasi profil anggota.
- Seluruh **20 tes** di enam berkas lulus melalui Bun. Pengujian Google Kalender memakai respons API simulasi. Audit mencakup repository mandiri dan pratinjau lokal per 8 Desember 2026. Pengiriman ke akun Google reporter dan lingkungan produksi belum diuji.
- Rujukan implementasi untuk akun, agenda, hak akses dan penugasan. [Aplikasi dan profil](../../apps/redaksi/src/App.jsx) · [Beranda](../../apps/redaksi/src/Home.jsx) · [Aturan tugas](../../apps/redaksi/src/model.js) · [Penyimpanan proyek](../../apps/redaksi/src/liputan.js) · [Formulir penugasan](../../apps/redaksi/src/ProjectAssignments.jsx) · [Detail tugas](../../apps/redaksi/src/TaskDetail.jsx)
- Rujukan implementasi untuk pekerjaan hilir. [Aturan publikasi](../../apps/redaksi/src/publication.js) · [Kalender terbit](../../apps/redaksi/src/Calendar.jsx) · [Laporan dan target](../../apps/redaksi/src/Report.jsx) · [Aturan CSV](../../apps/redaksi/src/report.js) · [Notifikasi](../../apps/redaksi/src/notifications.js) · [Sinkronisasi kalender reporter](../../apps/redaksi/src/ReporterCalendar.jsx) · [Panduan integrasi](../google-kalender-reporter.md)
```

</details>

### 28. docs/catatan/2026-12-08-beranda-admin.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-beranda-admin.md). Sidik isi: e18d0753f6cf.

<details>
<summary>Beranda Admin · 8 Desember 2026</summary>

```markdown
# Beranda Admin · 8 Desember 2026

## Permintaan pengguna

Pengguna menginginkan beranda khusus Admin untuk melihat aktivitas Widi dan anggota sekaligus mengelola akses tim, dengan tema gradasi Ruang Redaksi serta tata letak desktop dan HP.

## Keputusan rancangan

Beranda Admin menjadi halaman awal bagi pemilik yang telah masuk dengan Google. Bagian **Kelola akses tim** pada beranda memakai formulir yang juga digunakan pengelola akses. Tautan lama ke bagian itu tetap bisa digunakan. Sebelumnya pemilik langsung diarahkan ke halaman pengelolaan akses tersendiri. [Penetapan akun Admin](2026-12-08-ruang-kerja-tim.md)

Ringkasan menampilkan jumlah usulan menunggu keputusan, tugas terbuka dan produk terbit dari ruang kerja bersama. Riwayat menampilkan waktu, pelaku, tindakan dan judul pekerjaan, dengan pilihan untuk melihat satu anggota atau seluruh tim. Angka ringkasan tetap mencakup seluruh tim ketika riwayat disaring.

## Implementasi

Server mencatat aktivitas dalam transaksi yang menyimpan perubahan pekerjaan. Daftar meliputi usulan, keputusan, penugasan, progres, hambatan, pengiriman dan pemeriksaan hasil, perubahan produk publikasi, serta pembaruan target pekanan. Server mengambil sampai 30 aktivitas terakhir untuk pilihan pelaku. Beranda menampilkan delapan terlebih dahulu dan memperbarui data saat terbuka. Waktu ditampilkan dalam WIB.

Riwayat sebelum fitur ini diaktifkan diambil dari pekerjaan yang sudah mempunyai waktu kejadian. Progres, hambatan, perubahan jadwal dan target lama yang tidak mempunyai waktu mulai tercatat untuk perubahan berikutnya. API untuk Admin mengirim judul dan metadata aktivitas. Naskah, isi catatan dan tautan hasil mengikuti akses editorial biasa.

## Verifikasi

- Pada sesi Google Admin yang telah aktif di pratinjau lokal, beranda memuat tiga angka nol, keadaan riwayat kosong dan akun Admin aktif. Pengujian alur berisi data memakai basis data dan akun uji terpisah.
- Uji server mencakup alur usulan Resti hingga keputusan Widi dan publikasi, urutan dan penyaringan aktivitas, migrasi riwayat lama, serta penolakan akses dari anggota dan pengelola delegasi. Seluruh 32 tes Bun lulus dan build produksi berhasil.
- Uji browser pada lebar 320, 390, 903 dan 1.440 piksel memeriksa filter, keadaan kosong dan daftar berisi, serta penyimpanan peran. Tautan ke **Kelola akses tim** bisa dipakai dengan keyboard dan tidak ditemukan luapan horizontal.
```

</details>

### 29. docs/catatan/2026-12-08-dialog-konfirmasi.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-dialog-konfirmasi.md). Sidik isi: 7df26f9bb070.

<details>
<summary>Dialog konfirmasi Ruang Redaksi · 8 Desember 2026</summary>

```markdown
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
```

</details>

### 30. docs/catatan/2026-12-08-logo-kanal-publikasi.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-logo-kanal-publikasi.md). Sidik isi: 73c5c971632f.

<details>
<summary>Logo kanal publikasi</summary>

```markdown
# Logo kanal publikasi

Pengguna meminta logo pada pilihan kanal di formulir Jadwal produk. Daftar dan nilai terpilih menampilkan logo berdampingan dengan nama. Website memakai ikon P Pandangan Jogja. Kumparan memakai ikon dari [situs Kumparan](https://kumparan.com/). Ikon Instagram, TikTok, dan Threads berasal dari [Bootstrap Icons](https://github.com/twbs/icons/tree/v1.13.1). Aset disertakan di aplikasi.

Pada pratinjau Widi selebar 999 dan 320 piksel, kelima gambar berhasil dimuat. Pemilihan Instagram dengan keyboard dan Threads dengan sentuhan berhasil menyimpan jadwal dan menampilkan kembali kanal terpilih saat jadwal diedit. Build produksi dan 33 tes Bun lulus.

## Kalender terbit

Pengguna meminta logo kanal yang sama di filter Kalender terbit dan pada setiap produk agar platform langsung terlihat di desktop dan HP. Kalender dan formulir Jadwal produk kini memakai komponen pilihan kanal dan aset yang sama. Pada kalender, opsi Semua kanal memakai ikon lapisan, dan setiap produk menampilkan logo di samping nama kanal.

Pengujian browser dengan lima produk demo memeriksa profil Widi pada lebar 1440 dan 999 piksel serta Nayu pada lebar 320 piksel. Semua gambar dimuat dari aset yang sama. Pemilihan kanal lewat keyboard maupun sentuhan menyaring daftar, Buka tugas membuka detail asal, dan Semua kanal menampilkan kembali lima produk. Halaman tidak meluap secara horizontal. Build produksi dan 33 tes Bun berhasil.

## Produk terbit di Laporan mingguan

Pengguna meminta logo yang sama ditampilkan di samping nama kanal setiap produk terbit pada Laporan mingguan Widi. Daftar memakai komponen yang sama dengan Kalender terbit. Setiap logo berukuran 16 piksel dan sejajar dengan nama kanal di tabel desktop maupun di bawah label Kanal pada HP.

Pengujian browser menggunakan lima produk demo, masing-masing satu untuk Website, Kumparan, Instagram, TikTok, dan Threads. Di enam lebar layar dari 320 sampai 1440 piksel, kelima logo berhasil dimuat, tetap sejajar dengan nama, dan berada di dalam sel tanpa luapan horizontal. Build produksi dan 33 tes Bun lulus.

## Tipografi Semua kanal

Pengguna menunjukkan bahwa teks Semua kanal terpecah menjadi dua baris pada filter kalender di Helium. Lebar kontrol desktop ditambah dan tulisan dijaga dalam satu baris dengan jarak yang cukup dari ikon dan panah. Di HP, kontrol mengikuti lebar ruang yang tersedia.

Uji browser mereproduksi teks dua baris sebelum perbaikan. Sesudah perbaikan, tulisan di kontrol dan daftar pilihan tampil satu baris pada sepuluh ukuran layar dari 320 hingga 1920 piksel. Pemilihan Instagram dan pengembalian ke Semua kanal berhasil pada seluruh ukuran tanpa luapan horizontal. Build produksi berhasil.
```

</details>

### 31. docs/catatan/2026-12-08-logo-pandangan-jogja.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-logo-pandangan-jogja.md). Sidik isi: 520ace050cb0.

<details>
<summary>Logo Pandangan Jogja</summary>

```markdown
# Logo Pandangan Jogja

Pengguna meminta penggantian tanda “pj.” di sidebar dengan logo kantor dari lampiran. Berkas JPEG lampiran disalin sebagai aset lokal. Komponen merek menampilkan logo di atas nama Ruang Redaksi dan menu HP memakai logo yang sama. Area tampilan membingkai tulisan agar ruang putih pada gambar persegi tidak mengecilkan logo.

Pemeriksaan visual pada halaman Liputan mencakup sidebar desktop 1338 piksel dan menu HP 320 piksel. Keduanya menampilkan tulisan logo lengkap. Build produksi berhasil dan menyertakan gambar.

## Favicon Ruang Redaksi

Pengguna meminta logo resmi dipakai sebagai favicon yang tetap jelas pada ukuran kecil. Favicon mengambil huruf P berwarna merah muda dan cokelat langsung dari logo lampiran. Berkas ICO berisi ukuran 16, 32, 48, dan 64 piksel. Browser berhasil memuat ikon dan membaca keempat ukuran. Tampilan 16 piksel diperiksa, serta halaman dan berkas ikon hasil build produksi diverifikasi.

## Posisi logo dalam navigasi

Pengguna meminta posisi logo ditata kembali agar selaras dengan tampilan dashboard. Logo yang sebelumnya berada di atas judul sidebar dipindahkan ke bagian bawah, di atas informasi ruang kerja dan di bawah garis pemisah. Nama Ruang Redaksi menempati baris teratas yang sejajar dengan header halaman. Pada menu HP, logo berada setelah daftar navigasi.

Uji browser pada halaman Liputan mencakup ukuran 999 × 796 piksel sesuai anotasi, 999 × 410 piksel, dan 320 × 568 piksel. Logo tampil utuh di bawah navigasi dan menu Kalender terbit bisa dibuka pada ketiga ukuran.

## Posisi logo pada login dan Beranda Admin

Pengguna meminta penempatan logo kantor pada halaman login dan Beranda Admin mengikuti dashboard Widi dan anggota, termasuk di HP. Nama Ruang Redaksi tetap di atas. Logo resmi ditempatkan rata kiri setelah garis pemisah di bawah tautan demo pada kartu login dan setelah panel aktivitas serta akses tim pada Beranda Admin. Layar menunggu peran, akses dinonaktifkan, dan halaman kelola akses terpisah juga memakai komponen logo bawah yang sama.

Pemeriksaan browser pada 1338 × 796 dan 320 × 568 piksel menggunakan sesi simulasi. Pada halaman login dan Beranda Admin, logo dimuat satu kali, selebar 112 piksel, sejajar dengan tepi kiri konten, dan bisa dilihat utuh tanpa gulir horizontal.
```

</details>

### 32. docs/catatan/2026-12-08-panel-notifikasi.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-panel-notifikasi.md). Sidik isi: 253ba1d084a0.

<details>
<summary>Panel notifikasi di header</summary>

```markdown
# Panel notifikasi di header

Pengguna meminta panel notifikasi Widi dan anggota dirapikan di desktop dan HP, diberi animasi Motion saat dibuka dan ditutup, serta membedakan pesan yang sudah dibaca dari yang belum dibaca.

Panel tampil di kanan atas pada desktop dan dari bawah pada HP. Kepala panel mempertahankan jumlah pesan yang belum dibaca saat daftar digulir. Pesan yang belum dibaca memakai latar hijau muda, titik, dan label. Pesan yang telah dibaca memakai centang dan label. Membuka panel saja tidak menandai pesan sebagai dibaca.

Pengujian browser menggunakan akun demo Widi pada 999 piksel dan Resti pada emulasi HP 320 dan 390 piksel. Penanda dan jumlah berubah setelah memilih Tandai dibaca, status tetap tersimpan setelah pemuatan ulang, dan Buka tugas menampilkan detail. Gerakan masuk dan keluar terukur pada desktop dan HP, dan berlangsung seketika saat preferensi pengurangan gerak aktif. Tombol tutup serta Escape mengembalikan fokus ke lonceng. Build produksi dan 33 tes Bun berhasil.
```

</details>

### 33. docs/catatan/2026-12-08-rancangan-editor-tiptap.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-rancangan-editor-tiptap.md). Sidik isi: 3c3341003f55.

<details>
<summary>Rancangan editor Tiptap untuk Ruang Redaksi</summary>

````markdown
# Rancangan editor Tiptap untuk Ruang Redaksi

**Status — Disetujui dan diterapkan pada 8 Desember 2026.** Pengguna menyetujui rancangan tahap pertama dan meminta implementasi Tiptap khusus isi naskah, dengan draf beserta format yang tersimpan otomatis pada perangkat yang sama.

## Di mana editor muncul

Tahap pertama menggunakan Tiptap khusus pada **Isi naskah yang dikirim** di Detail tugas. Di sinilah anggota menulis artikel, Widi membaca versi tertentu, dan hasil persetujuan menjadi dasar publikasi.

| Bagian dashboard | Usulan |
| --- | --- |
| Detail tugas → Kirim naskah / Kirim revisi / Kirim versi baru | Anggota menyunting isi dengan Tiptap. Saat kembali ke tugas yang sama, anggota dapat melanjutkan draf lokal. Revisi baru dimulai dari versi kiriman sebelumnya. |
| Detail tugas → Baca naskah versi tertentu | Widi dan anggota yang berhak melihat versi tersebut mendapatkan tampilan baca dengan paragraf, subjudul, kutipan, dan tautan yang sama persis seperti kiriman. |
| Liputan → Alasan usulan dan Penugasan → Hasil yang diminta | Kedua kolom memakai isian teks biasa pada tahap pertama. |
| Ringkasan kiriman, catatan keputusan atau revisi, hambatan, dan catatan capaian | Usulan awal menggunakan teks biasa. Kolom ini umumnya cukup diisi satu atau dua kalimat. |

## Contoh tampilan anggota

Contoh isi dan nama tindakan berikut menggambarkan tugas “Pagi di Pasar Beringharjo” saat Nayu mengirim revisi.

```text
Pagi di Pasar Beringharjo
Kirim revisi

Isi naskah yang dikirim
┌────────────────────────────────────────────────────────┐
│ Paragraf ▾  │  B  I  │  Daftar  Kutipan  Tautan  │  ↶ ↷ │
├────────────────────────────────────────────────────────┤
│ Pintu kios pertama terbuka ketika lorong masih lengang. │
│                                                        │
│ Suara dari lapak batik                                 │
│ “Pagi begini kami baru mulai menata dagangan.”          │
└────────────────────────────────────────────────────────┘

Draf tersimpan di perangkat ini · 16.42 WIB

Ringkasan hasil       [Saya menambahkan kutipan pedagang.]
Tautan hasil (opsional) [                               ]
                                  [Tutup]  [Kirim revisi]
```

**Desktop.** Latar menulis putih, teks gelap rata kiri, ukuran awal 16–17 piksel, dan jarak baris sekitar 1,6. Gradasi tetap menjadi latar dashboard. Pilihan format aktif memakai aksen hijau Ruang Redaksi. Judul tugas ada di luar isi artikel sehingga penulis langsung mulai dari paragraf pertama.

**HP.** Area menulis memakai lebar panel. Baris alat berisi **Paragraf**, **Tebal**, **Miring**, dan **Lainnya**. Menu Lainnya memuat daftar, kutipan, tautan, urungkan, dan ulangi. Target sentuh minimal 44 piksel. Saat papan ketik muncul, paragraf dan kursor aktif tetap dapat digulir ke area yang terlihat. Menutup menu format mengembalikan fokus ke teks yang dipilih.

**Format MVP.** Paragraf, satu tingkat subjudul, tebal, miring, daftar berpoin atau bernomor, kutipan, tautan HTTPS, urungkan, dan ulangi. Tempelan dari Google Docs atau Word mempertahankan struktur yang didukung dan mengikuti tipografi Ruang Redaksi. Tombol memakai ikon Lucide, nama aksesibel berbahasa Indonesia, serta indikator aktif yang dapat dibaca dengan keyboard atau pembaca layar.

## Draf otomatis dan melanjutkan besok

**Saat menulis.** Setiap perubahan isi atau format memicu penyimpanan lokal. Usulan teknisnya adalah menulis ke IndexedDB segera setelah perubahan, menggabungkan perubahan yang datang selama penulisan sebelumnya, dan menyimpan versi terbaru secara berurutan. Saat pengguna menutup editor atau tab mulai masuk latar belakang, aplikasi segera mencoba menyelesaikan perubahan yang tertunda. Penutupan tab bukan satu-satunya pemicu simpan.

**Umpan balik.** Satu baris kecil di bawah editor menunjukkan **Menyimpan draf…** lalu **Draf tersimpan di perangkat ini · 16.42 WIB** setelah penulisan berhasil. Bila penyimpanan gagal, tampilkan **Draf belum tersimpan** dengan **Coba lagi**, pertahankan isian yang sedang terbuka, dan tampilkan waktu simpan terakhir yang berhasil. Penyimpanan draf berjalan tenang tanpa dialog konfirmasi pada setiap ketikan.

**Saat kembali.** Contohnya, Nayu menutup tab setelah melihat status tersimpan. Besok ia masuk dengan akun dan profil browser yang sama, membuka tugas itu, lalu memilih **Lanjutkan draf**. Editor memuat tulisan terakhir beserta subjudul, daftar, kutipan, dan tautannya. Jika belum ada draf, editor memakai isi versi tugas saat ini. Pemulihan mengandalkan data situs yang masih tersimpan di browser tersebut.

**Saat menutup atau mengirim.** **Tutup** menyimpan dan meninggalkan editor. Jika penyimpanan terakhir gagal, editor memberi kesempatan untuk mencoba lagi sebelum keluar. **Buang draf** tersedia sebagai tindakan terpisah dengan konfirmasi. Hanya **Kirim naskah** atau **Kirim revisi** yang mengirim versi untuk Widi. Setelah pengiriman berhasil dikonfirmasi, hapus salinan draf yang persis sesuai dengan kiriman. Jika kirim gagal, draf tetap tersedia saat tugas dibuka kembali.

**Jika tugas telah berubah.** Periksa akun, hak akses tugas, versi dasar naskah, dan status tugas saat hendak memulihkan draf. Jika anggota masih berhak tetapi versi dasar sudah berbeda, tampilkan pilihan **Lihat draf lama** dan **Buka versi terbaru** agar anggota dapat membandingkan dan menyalin bagian yang diperlukan. Perubahan dari dua tab perlu dideteksi sebelum menimpa salinan lokal yang lebih baru.

## Dari kiriman sampai keputusan Widi

1. Nayu membuka tugas naskah dan menulis atau memperbarui isi. Isi dan format tersimpan otomatis sebagai draf lokal milik Nayu.
2. **Kirim naskah** atau **Kirim revisi** mengirim isi berformat bersama ringkasan dan tautan hasil. Saat penyimpanan berlangsung, formulir terkunci. Jika gagal, **Coba lagi** memakai isi beserta format yang sama.
3. Widi membuka versi kiriman dalam tampilan baca. **Setujui naskah** atau **Minta revisi** mencatat keputusan pada versi yang dibaca. Setelah revisi dikirim, kedua versi beserta catatannya bisa dibuka kembali.
4. Saat naskah disetujui, penjadwalan produk per kanal tetap merujuk pada versi yang disetujui. Editor ini berada di alur kerja internal redaksi.

## Data dan integrasi yang diusulkan

- Gunakan Tiptap untuk React dengan StarterKit yang dikonfigurasi sesuai format MVP. Muat editor saat formulir penulisan dibuka agar Beranda dan Kalender tetap ringan. [Panduan React](https://tiptap.dev/docs/editor/getting-started/install/react) · [StarterKit](https://tiptap.dev/docs/editor/extensions/functionality/starterkit)
- Simpan dokumen berformat sebagai JSON Tiptap pada setiap kiriman dan simpan teks polos turunannya untuk kompatibilitas dengan alur tugas saat ini. Naskah lama yang berupa string dibaca sebagai teks literal dengan pemisah paragraf atau baris yang sama. Versi lama tetap dapat ditampilkan meski hanya punya teks polos. [Penyimpanan dokumen Tiptap](https://tiptap.dev/docs/editor/core-concepts/persistence)
- Pada data tim, server memvalidasi struktur, format yang diizinkan, tautan, dan batas isi naskah yang berlaku saat ini, yaitu 100.000 karakter teks. Simpan dokumen dan teks turunannya bersama dalam satu perubahan versi. Pemeriksaan pengiriman ulang perlu mencakup isi berformat agar perubahan tebal atau kutipan juga terdeteksi. Terapkan pembacaan yang sama pada data demo, dengan penyimpanan terpisah dari data tim.
- Simpan isi naskah dalam JSON Tiptap, waktu simpan, versi dasar, dan revisi lokal. Pisahkan draf menurut ruang kerja atau mode demo, identitas akun dan anggota, serta ID tugas. Pulihkan hanya untuk identitas yang cocok dan memiliki akses. Draf tetap tersedia melewati pergantian hari. Ringkasan pengiriman dan kolom lain mengikuti perilaku formulir yang sudah ada.

## Kriteria penerimaan setelah disetujui

- Kiriman yang memuat subjudul, kutipan, daftar, dan tautan terlihat sama saat Widi membukanya. Revisi mempertahankan versi dan format kiriman sebelumnya di riwayat.
- Kiriman kosong, termasuk paragraf kosong berformat, mendapat pesan di editor. Kegagalan simpan mempertahankan teks, format, dan ringkasan. Percobaan ulang hanya mencatat satu kiriman.
- Naskah lama bisa dibaca dan dijadikan dasar revisi. Akun yang hanya memiliki akses baca tetap dapat membaca dan mengikuti tautan tanpa memperoleh akses menyunting.
- Pada lebar 320 dan 390 piksel, alat dan isi bisa digunakan tanpa gulir mendatar. Pada desktop, pemformatan teks terpilih dapat dilakukan memakai mouse maupun keyboard.

- Anggota mengetik dan memformat naskah, melihat status tersimpan, menutup tab, lalu membuka kembali tugas keesokan harinya dengan akun, browser, dan perangkat yang sama. Isi terakhir beserta formatnya dapat dilanjutkan.
- Simulasikan kegagalan simpan lokal, gagal kirim, perubahan versi dari tab lain, dan pergantian akun. Pastikan status sesuai hasil penyimpanan, draf yang masih diperlukan dapat dipulihkan oleh pemiliknya, dan Widi baru menerima kiriman setelah anggota mengirim.

## Riwayat koreksi

Pada rancangan awal, draf diusulkan bertahan selama formulir terbuka dan cakupan editor masih ditanyakan. Pengguna kemudian menetapkan Tiptap khusus untuk isi naskah pada tahap pertama dan meminta draf otomatis yang dapat dilanjutkan besok di perangkat yang sama. Dokumen direvisi untuk ditinjau kembali sebelum implementasi. Pengguna kemudian menyetujui rancangan tersebut.

## Hasil implementasi dan verifikasi

Editor Tiptap tersedia pada formulir kiriman naskah anggota. Isi dan format disimpan ke IndexedDB per akun, profil anggota, tugas, versi, status dan mode ruang kerja. Draf yang sudah tersimpan dapat dibuka melalui **Lanjutkan draf**. Widi membaca versi yang dikirim oleh anggota. Ringkasan hasil dan catatan pemeriksaan tetap memakai isian teks biasa.

Uji browser di mode demo memulihkan subjudul tebal setelah tab ditutup dan tanggal dimajukan satu hari. Naskah muncul pada riwayat Widi setelah dikirim. Pengujian pada lebar 320 piksel memeriksa pemulihan dan pengiriman. Pada 390 piksel, pengujian memeriksa konflik dua tab, percobaan ulang setelah simulasi kegagalan penyimpanan lokal, dan konfirmasi buang draf. Pengujian API tim dengan basis data sementara memeriksa validasi isi, format per versi, dan pengiriman ulang. Seluruh 34 pengujian Bun lulus dan build produksi berhasil.

## Koreksi tampilan editor

Pengguna menilai tampilan awal terlalu kuno dan meminta Tiptap UI yang elegan dan modern. Toolbar buatan awal diganti dengan komponen Toolbar, ToolbarGroup, dan ToolbarSeparator resmi dari Tiptap UI. Penyesuaian desain memakai area naskah putih, huruf serif untuk membaca dan menulis, serta status draf pada tepi bawah editor. Di HP, tombol Lainnya membuka perintah tambahan. [Referensi Simple Editor](https://tiptap.dev/docs/ui-components/templates/simple-editor)

Pratinjau browser pada lebar 1280, 390, dan 320 piksel menunjukkan toolbar dapat digunakan tanpa luapan horizontal. Pengujian memulihkan draf setelah tab ditutup, membaca format pada kiriman Widi, mendeteksi dua tab yang menyunting draf yang sama, dan mencoba ulang penyimpanan lokal yang gagal.

## Baca naskah di Detail tugas

Pengguna meminta tampilan baca Widi dan anggota mengikuti editor Tiptap UI, mempertahankan format kiriman, dan nyaman di desktop serta HP. Setiap versi kini memiliki lembar baca dengan judul yang dapat dibuka melalui sentuhan atau keyboard. Naskah awal ditampilkan terbuka. Isi menggunakan huruf serif editor, lebar baris terbatas, dan padding responsif.

Uji browser di mode demo memakai profil Widi dan Nayu pada lebar 1280, 390, dan 320 piksel. Subjudul, tebal, miring, kutipan, daftar dengan nomor awal, tautan panjang, baris baru, dan paragraf kosong terjaga. Kiriman lama berupa teks polos serta naskah awal dapat dibaca. Lembar dan dialog muat tanpa gulir horizontal pada semua ukuran yang diuji.

## Riwayat kiriman naskah

Pengguna meminta versi terbaru, status pemeriksaan dan catatan revisi Widi mudah dibedakan di Detail tugas Widi serta anggota. Kiriman kini diurutkan dari nomor versi tertinggi dan kiriman paling atas mendapat label Terbaru. Setiap kiriman menampilkan status dengan ikon dan teks, ringkasan dari pengirim, dan lembar Baca naskah versi tersebut. Catatan revisi dan persetujuan diberi judul sesuai keputusan serta nama pemeriksa. Waktu kirim ditampilkan dalam WIB jika tercatat.

Verifikasi browser pada profil demo Widi dan Nayu mencakup versi terbaru yang menunggu pemeriksaan, versi sebelumnya yang disetujui, dan versi yang pernah diminta revisi. Catatan dan isi naskah tampil pada versi yang sesuai. Kartu dan dialog muat pada lebar 320, 390, dan 1280 piksel. Seluruh 34 tes Bun lulus dan build produksi berhasil.

## Bandingkan versi kiriman

Pengguna meminta Widi dan anggota dapat melihat teks yang ditambahkan dan dihapus setelah revisi dari riwayat kiriman. Jika sedikitnya dua kiriman memiliki isi naskah, tombol **Bandingkan versi** membuka dua versi terkini dan menyediakan pilihan pasangan versi lain dari tugas tersebut. Teks ditampilkan satu kolom dengan tambahan bergaris bawah serta penghapusan bercoret. Perbandingan memakai isi teks naskah lama maupun Tiptap, mengabaikan perubahan format saja, dan menampilkan keterangan ketika kedua teks sama. Untuk perombakan besar, tersedia perbandingan per baris atau kedua teks secara utuh.

Uji browser memakai profil demo Widi dan Nayu pada lebar 320, 390, dan 1280 piksel. Pengujian mencakup pasangan bawaan, pergantian pasangan, teks identik, tambahan dan penghapusan, pembukaan dengan keyboard, serta riwayat satu kiriman. Seluruh 37 tes Bun lulus.

## Navigasi antarperubahan

Pengguna meminta Widi dan anggota dapat langsung melompat ke teks yang ditambah atau dihapus melalui tombol Sebelumnya dan Berikutnya di Bandingkan versi. Panel menampilkan jumlah perubahan. Berikutnya membawa pembaca ke perubahan pertama, kemudian maju sesuai urutan teks. Setiap tambahan dan penghapusan merupakan satu tujuan. Bagian aktif diberi garis tepi serta nomor urut. Bilah navigasi mengikuti guliran di dalam dialog. Posisi diatur ulang ketika pasangan versi berganti.

Uji browser di mode demo menggunakan Widi dan Nayu dengan naskah panjang pada lebar 1280, 390, dan 320 piksel. Pemeriksaan memastikan enam tujuan berurutan terlihat di bawah bilah, pembaca dapat mundur melalui keyboard, dan kartu muat tanpa gulir horizontal. Batas awal dan akhir, perubahan tunggal, teks identik dan pergantian pasangan versi juga diuji. Semua 37 tes Bun lulus dan build produksi berhasil.

## Filter jenis perubahan

Pengguna meminta filter semua perubahan, hanya teks yang ditambahkan, atau hanya teks yang dihapus, beserta navigasi yang mengikuti pilihan tersebut untuk Widi dan anggota. Panel dibuka dengan Semua perubahan. Teks sekitar tetap terlihat. Penghitung, penyorotan dan kedua tombol navigasi memakai hasil filter yang sama. Saat jenis perubahan diganti, posisi kembali ke awal. Pilihan filter dipertahankan saat pasangan versi diganti selama panel terbuka. Jika tidak ada bagian yang cocok, panel menampilkan pesan dan menyembunyikan navigasi.

Uji browser dengan Widi dan Nayu pada lebar 1280, 390, dan 320 piksel memeriksa ketiga pilihan, urutan maju dan mundur, batas navigasi, teks sekitar, pergantian pasangan versi dan lebar dialog. Kasus satu jenis perubahan juga diuji untuk kedua pesan hasil kosong. Seluruh 37 tes Bun lulus dan build produksi berhasil.

## Jumlah bagian pada filter

Pengguna meminta jumlah tambahan dan penghapusan langsung terlihat sebelum Widi atau anggota memilih filter. Tiga pilihan kini tampil bersamaan dengan jumlah bagian berdasarkan pasangan versi, termasuk angka nol. Satu bagian adalah satu tujuan navigasi pada hasil perbandingan. Memilih filter hanya menyaring isi dan tujuan navigasi. Mengganti pasangan versi menghitung ulang ketiga angka. Pada layar HP pilihan disusun vertikal.

Uji browser pada profil Widi dan Nayu di lebar 320, 390, dan 1280 piksel memeriksa angka tiap pilihan sebelum dan sesudah penyaringan, navigasi maju dan mundur, serta perubahan pasangan versi. Kasus tambahan tanpa penghapusan dan teks identik turut diverifikasi. Seluruh 37 tes Bun lulus dan build berhasil.

## Pilihan filter bernilai nol

Pengguna meminta pilihan filter dengan jumlah nol dinonaktifkan dengan angka tetap terbaca pada desktop dan HP. Ini menggantikan perilaku sebelumnya yang mengizinkan jenis kosong dipilih. Pilihan kosong kini memakai radio nonaktif dengan angka nol dan garis tepi putus-putus. Jika jenis pilihan pengguna kosong setelah pasangan versi diganti, panel menampilkan Semua perubahan selama ada perubahan lain. Jika teks identik, ketiga pilihan dinonaktifkan dan pesan teks identik tampil.

Verifikasi browser dengan Widi dan Nayu pada lebar 1280, 390, dan 320 piksel memeriksa klik, navigasi keyboard, hitungan nol, pergantian pasangan, dan tombol Berikutnya. Seluruh 37 tes Bun lulus dan build berhasil.

Pengguna kemudian meminta alasan singkat di bawah setiap pilihan bernilai nol. Keterangan sekarang menyesuaikan jenis filter dan terhubung ke pilihan lewat aria-describedby. Saat pasangan versi berubah, alasan ikut diperbarui. Pemeriksaan browser dengan Widi dan Nayu pada lebar 1280, 390, dan 320 piksel memastikan posisi keterangan tepat di bawah pilihan terkait pada kondisi semua, satu, atau tanpa filter nonaktif. Seluruh 37 tes Bun lulus dan build berhasil.
````

</details>

### 34. docs/catatan/2026-12-08-ruang-kerja-tim.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-ruang-kerja-tim.md). Sidik isi: 267608a3542f.

<details>
<summary>Ruang kerja bersama dan persetujuan akses tim · 8 Desember 2026</summary>

```markdown
# Ruang kerja bersama dan persetujuan akses tim · 8 Desember 2026

## Permintaan dan koreksi pengguna

Pengguna memilih prioritas pertama dari [audit fitur](2026-12-08-audit-fitur-ruang-redaksi.md). Pengguna meminta login Google, data bersama, hak akses di server, dan pemisahan contoh dari data tim agar usulan Resti dari HP terlihat oleh Widi di laptop.

Pengguna mengoreksi urutan pendaftaran. Semua pengguna masuk melalui Google terlebih dahulu, kemudian pengelola menetapkan perannya. Pengguna menunda penentuan alamat email anggota dan menyatakan belum memiliki VPS atau hosting. Saat keputusan awal ini dibuat, akun pengelola produksi dan alamat rilis belum ditetapkan.

## Implementasi

- Halaman utama membuka ruang kerja dengan login Google. Server memverifikasi token Google dan tantangan browser lalu mengenali akun berdasarkan identitas Google yang stabil. Pengguna baru memperoleh status menunggu. Pengelola pertama ditetapkan secara lokal sesudah orang itu masuk sekali. Widi dan pengelola akses memiliki kewenangan tersendiri.
- Melalui **Kelola akses tim**, pengelola memilih akun yang telah masuk lalu menetapkan satu dari enam profil redaksi. Profil yang sama hanya dapat aktif pada satu akun. Persetujuan muncul pada layar yang sedang menunggu. Pengalihan profil dan pencabutan akses mengakhiri sesi lama. Hak pengelola juga dapat dicabut di terminal server.
- Layanan Bun dan SQLite menyimpan usulan, penugasan, hasil, pemeriksaan, produk, target pekanan, dan penanda notifikasi dibaca. Pembacaan serta perubahan mengikuti profil dalam sesi server. Perubahan dari anggota lain dimuat ulang secara otomatis saat tab terlihat atau pengguna kembali ke tab.
- Ruang kerja dimulai kosong. Halaman contoh dibuka eksplisit melalui `?mode=demo` dan memakai penyimpanan browser. Data demo tidak disalin ke basis data tim atau CSV tim. Konfigurasi web Google lokal yang sudah ada dapat dipakai untuk login. Ruang kerja dapat dijalankan sebagai satu layanan di belakang HTTPS dengan volume persisten ketika tim memiliki alamat bersama.

## Verifikasi

- Uji browser memakai tiga sesi terisolasi, penyedia identitas Google simulasi dan server aplikasi sebenarnya dengan SQLite sementara. Pengelola menetapkan peran bagi akun Widi dan Resti sesudah mereka masuk. Sebelum disetujui, akun tidak dapat membaca data kerja atau daftar akun. Sesudah disetujui, kedua halaman yang menunggu terbuka tanpa muat ulang manual.
- Usulan dari tampilan HP Resti muncul di tab desktop Widi dalam 2,34 detik. Setelah Widi menyetujui dan membuat penugasan, tugas muncul di antrean Resti dalam 2,84 detik. CSV berisi satu tugas uji tanpa contoh. Keluar dan penonaktifan anggota menghentikan akses pada permintaan berikutnya.
- Tampilan diuji pada lebar 320 dan 1.440 piksel. Pemeriksaan terpisah mengonfirmasi bahwa mode demo tidak mengirim permintaan API ruang kerja. Semua 28 tes Bun dan build produksi lulus. Perintah server produksi juga diuji untuk halaman utama, berkas JavaScript, konfigurasi login dan penolakan akses anonim.
- Server pengembangan lokal membaca Client ID. Basis data tim asli belum berisi akun Google. Login nyata oleh anggota dan akses antardua perangkat fisik melalui alamat HTTPS belum diuji. [Panduan aktivasi pengelola dan server](../../apps/redaksi/README.md)

## Penetapan akun Admin pengelola dashboard

Pengguna menetapkan akun Google baku `timitpandanganjogja@gmail.com` sebagai Admin dan meminta perannya ditampilkan di **Kelola akses tim**. Keputusan ini memperbarui prosedur penunjukan pengelola pertama melalui terminal. Enam profil editorial tetap dapat diberikan kepada Widi dan anggota setelah mereka masuk dengan Google.

**Implementasi.** Server mengikat peran Admin pada identitas Google terverifikasi milik akun baku. Setelah login, pemilik langsung membuka **Kelola akses tim**. Di daftar akun, alamat pemilik tampil aktif dengan peran tetap **Admin · Pengelola dashboard**. Admin dapat menetapkan atau menonaktifkan akses editorial anggota melalui formulir mereka. Widi memegang profil Kepala Divisi dan kewenangan keputusan editorial.

**Verifikasi.** Setelah server lokal dimuat ulang, tab yang sudah terbuka dengan akun baku menampilkan **Aktif** dan pilihan peran Admin yang terkunci. Basis data tim mencatat satu pemilik tanpa memakai profil editorial. Uji antarmuka terisolasi pada lebar 320, 903 dan 1.440 piksel memeriksa tampilan Admin dan pilihan enam profil untuk anggota. Seluruh 30 tes Bun dan build produksi berhasil.
```

</details>

### 35. docs/catatan/2026-12-08-smooth-tabs.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-08-smooth-tabs.md). Sidik isi: c2128facc538.

<details>
<summary>Transisi tab Ruang Redaksi · 8 Desember 2026</summary>

```markdown
# Transisi tab Ruang Redaksi · 8 Desember 2026

## Permintaan pengguna

Pengguna meminta pergantian tab di dashboard mengikuti [Smooth Tabs untuk React dari Motion](https://motion.dev/examples/react-smooth-tabs) agar lebih interaktif.

## Implementasi

Tiga pemilih di beranda dan Liputan memakai indikator yang bergeser mengikuti tab aktif. Pola berlaku untuk Widi dan anggota pada **Hari / Pekan / Bulan**, **Aktif / Review / Selesai**, serta **Usulan / Proyek**. Tombol dan indikator mengikuti warna tema Ruang Redaksi. Pemilihan tanggal kalender, kanal dan akun tetap mengikuti fungsinya masing-masing.

Di daftar tugas, panel sebelumnya bergerak keluar dan panel baru masuk sesuai arah pilihan. Selama transisi, hanya isi tab aktif yang dapat dioperasikan. Agenda dan Liputan menggerakkan isi pada tempatnya agar pilihan status dan draf yang sedang dibuka tetap tersimpan. Preferensi pengurangan gerak menampilkan pilihan langsung.

Tombol panah kiri dan kanan memilih tab sebelumnya atau berikutnya. Home dan End memilih tab pertama atau terakhir. Tab pada keyboard membawa fokus keluar dari kelompok pemilih menuju kontrol atau panel berikutnya.

## Verifikasi

Uji browser pada profil demo Widi dan Resti mencakup lebar 320, 390 dan 1.440 piksel. Pengujian memeriksa tap pada emulasi HP, tombol panah, Home dan End, fokus keyboard, pergantian cepat, angka tab, serta tampilan tanpa luapan mendatar. Posisi indikator dan gerakan masuk serta keluar panel antrean diperiksa per bingkai pada kedua arah. Dalam mode pengurangan gerak, pergantian berlangsung seketika.

Pilihan status antrean bertahan saat periode agenda berubah. Pada Liputan, Resti dapat melanjutkan draf dan mengirim usulan sesudah berganti tab. Widi dapat menyetujui lewat dialog dan melanjutkan draf penugasan. Build produksi dan seluruh 32 tes Bun berhasil.

## Transisi antarmenu

**Permintaan pengguna.** Setelah pergantian tab diperhalus, pengguna meminta transisi serupa saat berpindah antara Beranda, Liputan, Kalender terbit dan Laporan mingguan. Tema gradasi Ruang Redaksi serta kenyamanan desktop dan HP menjadi bagian dari permintaan.

**Implementasi.** Motion menampilkan konten menu tujuan dengan perubahan opasitas dari 72% ke 100% dan pergeseran vertikal enam piksel selama 180 milidetik. Navigasi, header dan gradasi tetap berada di tempat. Halaman tujuan langsung dapat digunakan. Muat pertama dan tautan ke bagian Beranda tampil seketika. Fokus berpindah ke judul tujuan, dan tautan bagian menunggu data agenda tersedia sebelum menggulir. Preferensi pengurangan gerak perangkat berlaku untuk tab dan transisi halaman, termasuk saat diubah ketika aplikasi sedang terbuka.

**Verifikasi.** Uji browser menggunakan profil demo Widi dan Resti pada desktop 1.440 piksel serta pengujian sentuh di 320 dan 390 piksel. Pemeriksaan meliputi amplitudo transisi per bingkai, navigasi cepat, Kembali/Maju, fokus keyboard, penutupan menu HP, tautan langsung Antrean/Tenggat dan perubahan preferensi gerak. Formulir Liputan bisa dibuka dari bingkai pertama. Pencarian Laporan dan navigasi bulan Kalender dapat digunakan. Pengujian menemukan satu konten utama pada setiap bingkai, tanpa luapan mendatar atau galat JavaScript. Seluruh 32 tes Bun dan build produksi lulus.

## Menu samping di HP

**Permintaan pengguna.** Pengguna meminta menu samping bergeser halus ketika dibuka dan ditutup di HP, mempertahankan tema gradasi Ruang Redaksi, dan langsung menutup setelah memilih halaman.

**Implementasi.** Panel masuk dari kiri selama 220 milidetik dan bergeser keluar selama 180 milidetik. Latar di belakangnya meredup, dan kepala menu memakai gradasi Ruang Redaksi. Ketukan pada tautan langsung memilih halaman serta melepaskan fokus modal. Selama animasi keluar, pengguna sudah dapat berinteraksi dengan halaman tujuan. Tombol Tutup, Escape dan ketukan di luar panel juga menutup menu. Pada perangkat dengan preferensi pengurangan gerak, menu beralih seketika.

**Verifikasi.** Pengujian sentuh memakai profil demo Widi pada lebar 320 piksel dan Resti pada 390 piksel. Panel terlihat bergerak pada kedua arah, latar meredup dan memudar, serta halaman tujuan dan fokus sudah berganti ketika panel mulai menutup. Tombol halaman tujuan dapat diklik saat animasi keluar masih berjalan. Memilih halaman yang sama, mengetuk latar dan membuka ulang dengan cepat juga berhasil. Uji keyboard mencakup Escape, tombol Tutup dan pemulihan fokus judul ketika browser Kembali/Maju. Ketika layar diperlebar, menu HP tertutup dan navigasi desktop tersedia. Mengaktifkan pengurangan gerak selama animasi menghentikan transisi. Seluruh 32 tes Bun dan build produksi berhasil.

## Penanda pilihan menu samping

Pengguna meminta interaksi pemilihan menu ditata ulang dengan Motion agar terasa khas Ruang Redaksi. Penanda hijau sepanjang 20 piksel berpindah ke tujuan dalam 200 milidetik. Latar dan teks aktif langsung menunjukkan pilihan. Pencatatannya menggunakan status navigasi yang sama dengan halaman dan riwayat browser. Garis pemisah mengelompokkan pintasan Beranda, dan Laporan mingguan memakai ikon grafik agar mudah dibedakan dari Antrean tugas.

Pada pratinjau Widi selebar 999 piksel, uji browser merekam posisi antara saat penanda bergerak. Pilihan lewat keyboard, riwayat Kembali, dan pergantian langsung saat pengurangan gerak aktif berhasil. Pada emulasi sentuh Resti selebar 320 piksel, memilih Tugas saya menutup panel dan membuka ulang panel menunjukkan tujuan aktif. Kalender terbit bisa dibuka tanpa luapan horizontal. Build produksi dan 33 tes Bun berhasil.

## Pemilih profil di header

Pengguna meminta pemilih Widi dan anggota dirapikan dengan Motion agar profil aktif mudah dikenali dan pergantian terasa halus di desktop dan HP. Pada pratinjau, baris aktif memakai centang, tulisan Aktif, dan garis hijau yang bergerak ke baris pilihan selama 200 milidetik. Profil langsung berubah dan dialog menutup sesudah gerakan selesai. Pengurangan gerak menerapkan pilihan seketika. Nama profil tetap terbaca pada header HP. Ketika anggota dipilih dari Laporan mingguan milik Widi, tujuan berpindah ke Beranda anggota.

Uji browser memakai desktop selebar 999 piksel dan emulasi HP selebar 320 serta 390 piksel. Perpindahan Widi ke Resti, pengenalan profil aktif saat menu dibuka kembali, penutupan lewat Escape, fokus keyboard, dan navigasi Kembali berhasil. Penanda bergerak pada desktop dan pengujian 390 piksel memakai pengurangan gerak. Build produksi serta 33 tes Bun berhasil.
```

</details>

### 36. docs/catatan/2026-12-09-ci-staging.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-09-ci-staging.md). Sidik isi: a9f846a74fbf.

<details>
<summary>GitHub Actions dan staging Ruang Redaksi</summary>

```markdown
# GitHub Actions dan staging Ruang Redaksi

Pengguna meminta tes dan build untuk setiap pull request serta deployment otomatis ke staging setelah merge ke main. Produksi memerlukan persetujuan pengguna.

Pengguna menyetujui subdomain staging-dashboard-tim pada EC2 yang sama dengan akun Linux, layanan, database dan kredensial deploy tersendiri. Pengguna menyetujui DNS staging, penambahan origin Google dan publikasi perubahan workflow di repository publik yang sekarang digunakan.

Workflow, penerima paket dan pemasang layanan disiapkan pada branch codex/ci-staging. DNS dan origin staging sudah disimpan. Konfigurasi dan cara memeriksa hasil rilis tersedia di docs/staging.md dan riwayat GitHub Actions.

Verifikasi di EC2 dan GitHub pada 9 Desember 2026. [Tes PR pertama](https://github.com/Naminaths/ruang-redaksi/actions/runs/48240559150) lulus. Sesudah merge, [deploy pertama dari main](https://github.com/Naminaths/ruang-redaksi/actions/runs/48240681778) lulus, termasuk pemeriksaan HTTPS dan sesi anonim. Proses staging membuka `/var/lib/ruang-redaksi-staging/team.sqlite`. Proses produksi tetap menjalankan rilis `cb5597950e26` dengan database kerja terpisah. Kedua pemeriksaan kesehatan mengembalikan HTTP 200.
```

</details>

### 37. docs/catatan/2026-12-09-kesiapan-produksi.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-09-kesiapan-produksi.md). Sidik isi: 1ca83f10974c.

<details>
<summary>Persiapan produksi Ruang Redaksi</summary>

```markdown
# Persiapan produksi Ruang Redaksi

Pada 9 Desember 2026 pengguna meminta dashboard disiapkan sampai dapat digunakan di produksi.

## Implementasi dan pemeriksaan

Agen memilih paket mandiri untuk runtime Bun dengan satu instans server dan SQLite persisten. Pengguna menentukan subdomain dashboard-tim pada pandanganjogja.com serta VPS AWS EC2 dengan CloudPanel. Paket dan panduan menggunakan origin tersebut, systemd untuk Bun, serta reverse proxy dan sertifikat di CloudPanel. Mode produksi memeriksa origin HTTPS, ID publik Google dan jalur absolut data sebelum membuka layanan. Operator dapat memeriksa kesiapan pada `/healthz` serta membuat cadangan SQLite saat aplikasi berjalan.

Instalasi menggunakan lockfile Bun. Seluruh 40 pengujian lulus. Pengujian lokal mencakup alur akses tim dan produksi, build frontend dan backend, penyajian aset dari paket terpisah, pembatasan akses anonim, atribut cookie, pencadangan dan restart dari hasil pemulihan. Pengujian menggunakan data sementara. Pada ukuran 1440 px dan 390 px, Chromium membuka halaman masuk, beranda demo Widi, dan beranda demo Resti dari arsip final tanpa luapan horizontal atau galat JavaScript halaman. Isi konfigurasi rilis juga diperiksa untuk origin dashboard-tim dan format ID Google.

## Status penerapan

Panduan operator tersedia di [Pemasangan produksi](../produksi.md). Resolver lokal dan resolver publik Google mengembalikan NXDOMAIN untuk dashboard-tim.pandanganjogja.com pada pemeriksaan awal. Pemasangan di EC2, konfigurasi DNS, sertifikat, serta verifikasi login Google lintas perangkat menunggu akses ke target. Pemeriksaan lokal tidak mencatat deployment publik.

Pengguna memberikan IP tujuan EC2 `52.65.81.160`. Pada pemeriksaan lanjutan, resolver lokal dan resolver publik Google sudah mengembalikan IP ini untuk `dashboard-tim.pandanganjogja.com`. Permintaan HTTPS ke `/healthz` berhenti saat negosiasi TLS sebelum menerima status HTTP. Konfigurasi alias OpenSSH pengguna di komputer ini kosong. Pemasangan dan pemeriksaan aplikasi di VPS masih menunggu jalur akses pengelolaan yang digunakan tim.

Pengguna mengakses EC2 melalui Termius dengan kunci SSH yang telah tersimpan. Termius terpasang di komputer pengguna. Kontrol desktop menolak membuka aplikasi ini karena kebijakan produk, sehingga sesi SSH dan kondisi server belum dapat diperiksa dari chat. Langkah berikutnya adalah pemeriksaan awal oleh pengguna dari sesi Termius yang biasa digunakan.

Pengguna kemudian memilih masuk SSH secara manual melalui AWS Console. Pilihan ini menggantikan Termius untuk langkah pemasangan berikutnya. Sesi dan kondisi instans belum terverifikasi.

Pengguna melaporkan web sudah online pada subdomain produksi. Pemeriksaan dari luar VPS menunjukkan HTTP 301 menuju HTTPS. Server menyajikan satu sertifikat dengan subject dan issuer yang sama untuk dashboard-tim.pandanganjogja.com. Windows melaporkan UntrustedRoot dan Bun menolak rantai sertifikat. Halaman aplikasi, /healthz dan API belum dapat diverifikasi melalui HTTPS tepercaya. Langkah operasional berikutnya adalah memasang sertifikat publik untuk subdomain pada CloudPanel.

Setelah pengguna memasang Let’s Encrypt, pemeriksaan publik berhasil memvalidasi TLS 1.3 dan sertifikat domain dari Let’s Encrypt yang berlaku hingga 9 Maret 2027. HTTP dialihkan dengan 301, halaman utama merespons 200. GET /healthz memberi 404 (Halaman tidak ditemukan). GET /api/session memberi 403 (Alamat ruang kerja tidak dikenali). Pada browser, halaman masuk memperlihatkan pesan yang sama dan tombol Coba lagi. Pemilihan akun Google dan login terautentikasi belum dapat diuji. Konfigurasi origin proses Bun, header Host dari NGINX, dan rilis yang dilayani masih perlu diverifikasi di EC2.

Pengguna meminta panduan bertahap melalui terminal AWS Console dan CloudPanel hingga login Google dapat digunakan. Pemeriksaan ulang dari luar VPS masih menunjukkan 404 pada /healthz dan 403 pada /api/session. Langkah diagnosis pertama adalah membandingkan status layanan, proses yang mendengarkan pada port 4438, serta respons lokal untuk host publik. Hasil dari terminal pengguna masih diperlukan sebelum menentukan perubahan.

Pengguna mengirim hasil pemeriksaan manual EC2. Unit ruang-redaksi.service berstatus not-found dan inactive. Bun (PID 42275 pada saat pemeriksaan) mendengarkan pada 127.0.0.1:4438. Untuk Host publik, permintaan langsung ke Bun juga mengembalikan 404 pada /healthz dan 403 pada /api/session. Langkah berikutnya adalah mengidentifikasi direktori kerja, pengelola proses, origin efektif saat peluncuran dan lokasi basis data aktif sebelum memperbarui layanan.

Hasil SSH pengguna menunjukkan Bun berjalan dari apps/redaksi dalam direktori situs CloudPanel milik pandanganjogja-dashboard-tim. Proses berada pada session-120.scope dengan induk Bun. RUANG_REDAKSI_ORIGIN tidak tercantum pada environment awal proses. SQLite aktif beserta WAL dan SHM berada di .data/ruang-redaksi.sqlite di akar direktori situs. Langkah selanjutnya adalah membuat dan memverifikasi snapshot SQLite di luar htdocs serta memeriksa keberadaan /healthz pada kode di VPS. Cadangan dan pemeriksaan tersebut belum dikonfirmasi.

Pengguna memverifikasi bahwa start.js pada VPS belum memiliki rute /healthz dan bahwa snapshot SQLite di direktori privat backup-redaksi-ey1hdzkx lolos pemeriksaan integritas. Agen memeriksa SHA-256 arsip lokal ruang-redaksi-cb5597950e26.tar.gz. Tahap berikutnya adalah mengunggah arsip ke direktori privat milik akun situs lalu memeriksa SHA-256 di EC2 sebelum uji rilis terpisah. Pengunggahan atau penggantian layanan belum dikonfirmasi.

Pengguna melaporkan checksum arsip di VPS berstatus OK dan meminta panduan untuk menguji /healthz serta /api/session secara terpisah. Uji yang disiapkan memakai Bun pada loopback port 4439, origin dari paket, serta salinan sementara snapshot terverifikasi. Hasil pemeriksaan HTTP dari instans belum dilaporkan; login Google interaktif dan pengalihan trafik produksi belum diuji pada tahap ini.

Pengguna melaporkan uji loopback di EC2 lulus pada salinan database: /healthz dan /api/session memberi 200, ID klien Google dan tantangan login tersedia. Tahap berikutnya adalah menempatkan rilis di luar htdocs serta menyiapkan unit systemd milik pengguna situs pada port 4439 yang menunjuk ke database kerja yang sudah ada. Unit belum dinyalakan dan belum ada pengalihan CloudPanel maupun verifikasi login Google interaktif.

Atas permintaan pengguna, agen melanjutkan lewat komputer pada sesi AWS EC2 Instance Connect dan CloudPanel. Unit ruang-redaksi.service sudah terpasang. Agen memverifikasi pengguna layanan dan jalur SQLite kerja, menyalakan unit serta mengaktifkannya saat boot. Rilis cb5597950e26 lulus uji lokal pada data kerja. App Port situs Node.js di CloudPanel diubah dari 4438 ke 4439 setelah port sementara dikosongkan untuk validasi panel, lalu unit diaktifkan kembali. Pemeriksaan HTTPS dari luar AWS memberikan 200 pada /, /healthz dan /api/session, dengan ID Google, nonce dan cookie Secure/HttpOnly. Akses anonim ke /api/workspace dan /api/admin/accounts memperoleh 401. Browser menampilkan tombol Login dengan Google. Verifikasi sesi Google pengguna memerlukan alur interaktif.

Percobaan tombol Login dengan Google di domain publik mencapai halaman Google tetapi menghasilkan 400 origin_mismatch. Pada Google Cloud milik akun tim, klien Ruang Redaksi hanya mendaftarkan dua origin lokal. Agen menyiapkan entri origin HTTPS produksi dan meminta konfirmasi penyimpanan daftar origin tepercaya.

Pengguna menyetujui penambahan origin dan pengujian login. Setelah Google Cloud menampilkan OAuth client saved, pengujian baru melalui Helium mencapai pemilih akun Google. Akun Admin baku berhasil masuk dan aplikasi membuka /#admin dengan judul Beranda Admin, bagian Aktivitas tim, Kelola akses tim, serta tombol Keluar. Verifikasi login Admin pada domain produksi selesai.

Pengguna menanyakan apakah perubahan GitHub otomatis diterapkan di VPS dan bagaimana praktik development, staging, serta production. HEAD main GitHub dan lokal sama pada 4643b06; commit tersebut belum memuat workflow GitHub Actions maupun skrip rilis produksi lokal. Deployment yang telah dilakukan menggunakan arsip rilis. Saran agen adalah menguji pull request, mengirim paket ke staging terisolasi, lalu mempromosikan paket yang sama ke production setelah persetujuan. Ini pembahasan alur, belum ada permintaan atau penerapan otomatisasi.

Pengguna meminta peninjauan perubahan lokal serta commit dan push kode dan skrip rilis ke repositori GitHub agar versi produksi bisa dibangun ulang. Kandidat commit dibangun dari salinan bersih indeks Git dengan Bun 1.4.4, lockfile beku, dan ID klien publik untuk rilis. Setelah aturan akhir baris ditetapkan, seluruh 18 berkas di dalam paket hasil build identik byte demi byte dengan isi arsip produksi cb5597950e26. Semua 40 tes aplikasi dan uji paket HTTP, sesi anonim, pemulihan cadangan serta restart lulus. Arsip, berkas lingkungan lokal, dan basis data kerja dikecualikan dari commit.
```

</details>

### 38. docs/catatan/2026-12-09-logo-login.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-09-logo-login.md). Sidik isi: 4df0e8bfdf4c.

<details>
<summary>Posisi logo pada kartu masuk</summary>

```markdown
# Posisi logo pada kartu masuk

Pengguna meminta logo Pandangan Jogja diletakkan rata tengah di atas judul “Masuk ke ruang kerja”. Header kartu masuk kini menempatkan logo resmi di antara nama aplikasi dan judul. Ini menggantikan penempatan logo di bawah tombol pada kartu masuk tanggal 8 Desember.

Verifikasi lokal pada lebar 320, 669, dan 1440 piksel menunjukkan logo tepat di tengah kartu, berjarak 16 piksel dari judul, dan halaman muat tanpa gulir horizontal. Build berhasil dan 42 tes lulus.

## Pilih dashboard

Pengguna meminta dua pilihan sebelum login Google. Kartu membuka login Redaksi atau mengarahkan pengguna ke halaman masuk Studio. Alamat Studio disetel saat build dengan VITE_STUDIO_LOGIN_URL. Pada localhost, tujuan bawaan ialah halaman Studio lokal port 4427.

Pengguna menetapkan /studio/ pada domain dashboard yang sama dan meminta verifikasi kedua login di staging sebelum produksi. Callback Google Studio disetujui khusus staging.
```

</details>

### 39. docs/catatan/2026-12-09-produksi-tanpa-demo.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-09-produksi-tanpa-demo.md). Sidik isi: 82c53f6f6c0a.

<details>
<summary>Produksi khusus ruang kerja tim</summary>

```markdown
# Produksi khusus ruang kerja tim

Pengguna meminta akses demo dihapus dari produksi agar dashboard digunakan untuk pekerjaan tim. Keputusan ini menggantikan pengujian demo pada domain produksi. Pratinjau lokal dan staging tetap tersedia untuk uji alur editorial. Produksi memakai login Google, profil yang diberikan server, dan database kerja. Tautan demo lama diarahkan ke halaman utama.
```

</details>

### 40. docs/catatan/2026-12-09-status-tugas-terbit.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-09-status-tugas-terbit.md). Sidik isi: fce102443742.

<details>
<summary>Penyelesaian tugas setelah publikasi</summary>

```markdown
# Penyelesaian tugas setelah publikasi

Pengguna melihat tugas Naskah lapak buku keliling masih berstatus Naskah disetujui setelah publikasi. Pengguna meminta status tugas menjadi Selesai.

Aturan implementasi untuk beberapa kanal: tugas selesai ketika semua produk terjadwal sudah tayang dan setidaknya satu produk berasal dari versi terbaru yang disetujui. Menambahkan jadwal kanal baru membuka kembali tugas sampai produk tersebut tayang. Publikasi versi lama tetap tersedia dalam riwayat.

Aturan ini berlaku untuk data demo dan ruang kerja tim, termasuk tugas yang sudah terbit sebelum perbaikan. Status ditentukan dari catatan tayang yang sudah tersimpan.

Verifikasi lokal memakai database uji sementara. Seluruh 41 tes lulus, termasuk satu dan beberapa kanal, tugas lama, riwayat demo, serta hitungan tugas aktif Admin. Build dashboard dan pemeriksaan buku proyek juga berhasil.
```

</details>

### 41. docs/catatan/2026-12-10-portal-meja-kerja-staging.md

Sumber: [buka dokumen asli](docs/catatan/2026-12-10-portal-meja-kerja-staging.md). Sidik isi: 272a7cf1456d.

<details>
<summary>Portal Meja Kerja Pandangan Jogja di staging</summary>

```markdown
# Portal Meja Kerja Pandangan Jogja di staging

## Keputusan pengguna

Pengguna menyetujui mockup desktop dan HP serta meminta penerapan pertama di staging dengan animasi GSAP dan Motion. Pada pemilih dashboard di HP, ilustrasi harus berada langsung di bawah logo Pandangan Jogja, sebelum judul dan kedua pilihan. Ini menggantikan penempatan ilustrasi di bawah pilihan pada mockup yang ditinjau. Komposisi dua kolom pada desktop tetap menjadi acuan.

## Ruang lingkup uji

Periksa urutan logo, gambar, judul dan pilihan pada HP, navigasi keyboard, preferensi kurangi gerakan, serta tata letak desktop. Uji login Google dari portal staging hingga beranda Redaksi dan Studio masing-masing. Penggunaan data dan akses mengikuti layanan staging masing-masing.
```

</details>

### 42. docs/catatan/arah-proyek.md

Sumber: [buka dokumen asli](docs/catatan/arah-proyek.md). Sidik isi: 02396b84236f.

<details>
<summary>Arah Ruang Redaksi</summary>

```markdown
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
```

</details>

### 43. docs/concepts_brief.md

Sumber: [buka dokumen asli](docs/concepts_brief.md). Sidik isi: b2da72becb3e.

<details>
<summary>Browse the home agenda by date</summary>

```markdown
# Browse the home agenda by date

**Author** Rhaichan Rasyid  
**Date** 2026-12-03  
**Status** Reviewed. The author approved the short-month rule and requested implementation.

## Overview

Widi and team members can browse their home agenda one day, week or month at a time. A selected date determines which period is shown. Switching views keeps that date. Previous and Next move one period at a time. Return to current period uses today's date in Jakarta and keeps the current view.

## Goals and boundaries

Show each accessible task once when its deadline or a scheduled work date falls within the selected dates. Weeks run Monday through Sunday, inclusive. Use the latest task status, even when viewing past dates. For example, a Tuesday assignment approved on Thursday appears approved when Tuesday is opened again. A member browsing last Tuesday who switches to Week sees the week containing that Tuesday; switching to Month shows its calendar month. This request concerns the home agenda of Ruang Redaksi.

## Analysis

Six independent reviewers examined the design, existing code, purpose, clarity, implementation steps and document structure. They found three points that affect what people will see.

- Browsing Tuesday must not make the app behave as if today were Tuesday. The app currently uses the real Jakarta date to load its daily sample workspace and label overdue work. Keep that date for reading and updating tasks. Use the selected date only to filter the home agenda. Access checks still use the active profile.
- Some months have no 29th, 30th or 31st. Approved rule for Month navigation: remember the preferred day and use the last available day in a shorter month. January 31 → February 28 → March 31 in 2027. If the user goes straight back from February, restore January 31. Switching to Day while in February shows February 28. February 2028 ends on the 29th.
- A task can match through both its deadline and several work dates. Count it once in the agenda and show it once in its queue. A priority or deadline panel can still link to it. An empty period should show its dates and keep the navigation available. While project records are loading, or if loading fails, avoid claiming that the period is empty.

## Alternatives weighed

The user chose current status when browsing earlier dates. Reconstructing status from the selected day would give a different answer for the Tuesday task approved on Thursday. Resetting to the present on every view change would lose the Tuesday that the user chose. For short months, moving permanently to the 28th is simpler, but returning to January would lose the original 31st. The review recommends remembering that original day for consecutive month steps.

## Decisions and checks before implementation

1. Open on the current Jakarta day. Label the views Hari, Pekan and Bulan. Show the actual date or range next to Previous, Next and Return to current period. Keep the active view when returning.
2. Reuse the existing date-range and task-access functions. Keep the browsing date separate from the real date used by notifications, reporting, Google Calendar and task updates. No additional service or stored copy of the agenda is needed for this design.
3. Check switching from a Tuesday to its Monday–Sunday week across a year boundary, then to the month containing that Tuesday. Check both ordinary and leap-year February and navigation out of an empty month.
4. Test with a persistent project assignment that was scheduled Tuesday and approved Thursday. From Tuesday's agenda verify its latest decision and task detail. Check a deadline-only task, a work-date-only match and overlapping dates. Verify Widi's team view and a member's own and shared tasks on desktop and mobile.
5. The author approved using the last available day of a shorter month and restoring the preferred day when available.
```

</details>

### 44. docs/google-kalender-reporter.md

Sumber: [buka dokumen asli](docs/google-kalender-reporter.md). Sidik isi: 71b5a7b90251.

<details>
<summary>Google Kalender untuk reporter</summary>

```markdown
# Google Kalender untuk reporter

Resti dan Gigih dapat mengaktifkan sinkronisasi dari detail penugasan mereka. Reporter memilih akun Google yang kalender utamanya akan menerima tenggat. Selama profil reporter terbuka dan izin sesi berlaku, aplikasi juga menyimpan penugasan baru yang muncul. Acara memakai tanggal dan jam tenggat WIB, judul tugas, serta pengingat popup 24 jam, 12 jam, dan 1 jam sebelumnya. Google Kalender menangani pengingat setelah acara tersimpan. Saat reporter menyambungkan kembali sesi, acara mendatang yang sebelumnya disimpan aplikasi akan memakai ketiga pengingat tersebut. Google hanya dapat mengirim pengingat yang waktunya masih akan datang. Izin notifikasi pada perangkat mengikuti pengaturan Google Kalender.

## Menyiapkan akses Google

1. Aktifkan Google Calendar API pada proyek Google Cloud untuk Ruang Redaksi. Siapkan layar persetujuan OAuth. Tambahkan akun reporter sebagai pengguna uji jika aplikasi eksternal masih dalam mode pengujian.
2. Buat OAuth client bertipe **Web application**. Daftarkan origin yang dipakai aplikasi, termasuk port lokal bila ada (misalnya `http://127.0.0.1:4473`), dan origin HTTPS aplikasi saat diterbitkan.
3. Di `apps/redaksi/.env.local`, isi `VITE_GOOGLE_CALENDAR_CLIENT_ID` dengan **Client ID** web. Nilai ini bersifat publik. Simpan client secret di luar kode dan konfigurasi frontend. Jalankan ulang server Bun atau build ulang untuk memuat konfigurasi.
4. Buka penugasan reporter dengan tenggat mendatang, pilih **Hubungkan dan sinkronkan penugasan saya**, lalu izinkan akses kalender milik akun yang dipilih. Pesan konfirmasi pada detail tugas muncul setelah Calendar API berhasil menyimpan acara.
5. Pilih **Hentikan sinkronisasi** untuk menghentikan kiriman berikutnya. Acara yang telah disimpan dapat dikelola di Google Kalender. Mengganti profil, memuat ulang halaman, atau berakhirnya izin sesi memerlukan penyambungan kembali. Token disimpan di memori sesi.

Pengiriman memakai Calendar API pada kalender utama dengan scope `calendar.events.owned`. ID acara diturunkan dari identitas proyek, tugas dan reporter agar pengiriman ulang ke kalender yang sama mempertahankan satu acara. Saat aplikasi reporter tertutup, penugasan baru menunggu sampai reporter membuka profilnya dan menyambungkan sesi kembali. Pengiriman sepanjang waktu dari server memerlukan penyimpanan penugasan bersama dan alur otorisasi server tersendiri.

Tanpa Client ID, **Tambahkan ke Google Kalender** membuka formulir acara dengan judul dan waktu WIB yang sudah terisi. Reporter memilih kalender, menetapkan pengingat 24 jam, 12 jam, dan 1 jam sebelum tenggat dan menekan **Simpan**. Perubahan tenggat pada acara manual harus diperbarui di Google Kalender. [Panduan acara siap isi](https://developers.google.com/workspace/calendar/api/concepts/inviting-attendees-to-events).

Reporter juga dapat memilih **Unduh acara (.ics)** dan mengimpornya lewat Google Kalender. Setelah impor, periksa pengingat pada acara karena aplikasi kalender dapat menerapkan setelan pengingatnya sendiri.

Lihat [panduan otorisasi Google](https://developers.google.com/identity/oauth2/web/guides/use-token-model), [daftar scope Calendar API](https://developers.google.com/workspace/calendar/api/auth), dan [referensi pembuatan acara](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert).
```

</details>

### 45. docs/produksi.md

Sumber: [buka dokumen asli](docs/produksi.md). Sidik isi: b965bea763ef.

<details>
<summary>Memasang Ruang Redaksi di produksi</summary>

````markdown
# Memasang Ruang Redaksi di produksi

Paket memuat dashboard hasil build, server HTTP dan API, alat cadangan, serta konfigurasi systemd dan origin Google untuk **dashboard-tim.pandanganjogja.com** pada AWS EC2 dengan CloudPanel. Jalankan satu instans Bun dengan disk lokal persisten untuk SQLite. Folder rilis dapat diganti tanpa memindahkan data. Hosting yang hanya menyajikan berkas statis tidak menjalankan API ini.

## Konfigurasi EC2 yang aktif

Pada 9 Desember 2026, situs CloudPanel bertipe **Node.js** dengan **App Port 4439**. Layanan `ruang-redaksi.service` berjalan dengan akun `pandanganjogja-dashboard-tim` pada loopback dan diaktifkan saat boot. Layanan membaca SQLite kerja pada `/home/pandanganjogja-dashboard-tim/htdocs/dashboard-tim.pandanganjogja.com/.data/ruang-redaksi.sqlite`. Rilis aktif adalah `cb5597950e26` di `/home/pandanganjogja-dashboard-tim/rilis-redaksi/`. Untuk pemeliharaan instans ini, gunakan jalur dan port tersebut. Contoh pemasangan pertama di bawah ditujukan untuk server baru.

## Membuat paket

Dari akar repositori, gunakan Bun 1.4.4 dan `tar`:

```sh
bun install --cwd apps/redaksi --frozen-lockfile
bun run release
```

Isi `VITE_GOOGLE_CALENDAR_CLIENT_ID` dengan ID publik aplikasi web Google di lingkungan build atau di `apps/redaksi/.env.local`. Vite memasukkannya ke aplikasi kalender reporter. Bangun ulang paket jika ID kalender berubah. ID login dibaca server setiap kali layanan dimulai. Client secret tidak digunakan.

Untuk membangun ulang rilis `cb5597950e26`, gunakan lockfile dari commit rilis, Bun 1.4.4, serta ID klien publik dari proyek Google Cloud Ruang Redaksi untuk login dan kalender. SHA-256 arsip yang dipasang di EC2 adalah `cb5597950e26b89260899d92be444814e75b52b30aababeb3faa53cfa79eccfc`. Nama arsip build baru dapat berbeda karena metadata waktu pada tar. Untuk membandingkan isi, cocokkan nama dan SHA-256 setiap berkas di dalam kedua arsip.

Ambil arsip `artifacts/ruang-redaksi-<hash>.tar.gz` dan berkas `.sha256` pasangannya. Perintah rilis menjalankan tes aplikasi, membangun frontend dan server, mengekstrak paket ke direktori sementara, lalu menguji HTTP, sesi anonim, dan restart dari cadangan. Data kerja serta konfigurasi lokal tidak disertakan.

## Pemasangan pertama pada AWS EC2 dengan CloudPanel

Untuk sesi terminal manual, buka **EC2 → Instances** di AWS Console. Pilih instans dengan Public IPv4 `52.65.81.160`, lalu **Connect → EC2 Instance Connect**. Gunakan opsi IP publik dan nama pengguna Linux yang sesuai dengan instans. Setelah tersambung, periksa Bun, NGINX, layanan Ruang Redaksi, dan port 4438 sebelum memasang paket. [Panduan AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-methods.html)

1. Di pengelola DNS zona `pandanganjogja.com`, record A `dashboard-tim` sudah terverifikasi mengarah ke IP EC2 `52.65.81.160`. Pertahankan record `www` untuk situs kantor. Jika alamat publik instans berubah, perbarui record subdomain. Siapkan systemd dan Bun 1.4.4 sesuai arsitektur instans. Unit layanan menggunakan executable Bun di `/usr/local/bin/bun` yang dapat dibaca pengguna layanan. Izinkan trafik web 80 dan 443 di security group EC2 dan firewall server. Bun mendengarkan di loopback port 4438.
2. Salin arsip dan checksum ke direktori yang sama. Ganti `<hash>` pada contoh di bawah dengan nilai di nama berkas. Verifikasi dan ekstrak ke direktori rilis baru.

   ```sh
   arsip='ruang-redaksi-<hash>.tar.gz'
   ```

   Setelah variabel terisi nama arsip sebenarnya, jalankan:

   ```sh
   sha256sum -c "${arsip}.sha256"
   rilis="/opt/ruang-redaksi/${arsip%.tar.gz}"
   sudo mkdir -p "$rilis"
   sudo tar -xzf "$arsip" -C "$rilis"
   sudo chmod -R a+rX "$rilis"
   sudo ln -sfnT "$rilis" /opt/ruang-redaksi/current
   sudo install -m 0644 "$rilis/ruang-redaksi.service" /etc/systemd/system/ruang-redaksi.service
   ```

3. Pasang konfigurasi dari arsip. Isinya hanya origin yang disetujui dan ID publik klien login Google dari konfigurasi build. Pada instalasi pertama:

   ```sh
   sudo install -m 0600 "$rilis/ruang-redaksi.env" /etc/ruang-redaksi.env
   ```

   Unit menetapkan mode produksi dan jalur data `/var/lib/ruang-redaksi/team.sqlite` dengan `StateDirectory`. Pastikan disk tersebut persisten pada server pilihan tim.

4. Mulai Bun dan periksa layanan lokal:

   ```sh
   sudo systemctl daemon-reload
   sudo systemctl enable --now ruang-redaksi
   curl --fail --head http://127.0.0.1:4438/healthz
   ```

5. Di **CloudPanel → Sites → Add Site → Create a Reverse Proxy**, gunakan domain `dashboard-tim.pandanganjogja.com` dan tujuan `http://127.0.0.1:4438`. Jika subdomain sudah memiliki situs, periksa konfigurasinya sebelum mengganti target. Pada vhost subdomain, pastikan NGINX meneruskan `Host` publik (`proxy_set_header Host $host;`) dan menghormati `Cache-Control: no-store` untuk `/api/`. [Menambahkan situs di CloudPanel](https://www.cloudpanel.io/docs/v2/frontend-area/add-site/)

6. Setelah DNS mengarah ke EC2, buka situs tersebut di **SSL/TLS → Actions → New Let’s Encrypt Certificate → Create and Install**. Periksa bahwa HTTPS tepercaya dan `/api/session` memberi HTTP 200 untuk pengunjung yang belum masuk. [Sertifikat di CloudPanel](https://www.cloudpanel.io/docs/v2/frontend-area/tls/)

## Mengaktifkan Google dan menerima rilis

- Di Google Auth Platform, tambahkan `https://dashboard-tim.pandanganjogja.com` pada **Authorized JavaScript origins** untuk klien login dan kalender (jika berbeda). Aktifkan Google Calendar API di proyek klien kalender. Jika aplikasi OAuth berstatus Testing, masukkan akun tim yang perlu mengotorisasi kalender. Periksa status audience dan verifikasi scope sebelum membuka akses di luar pengguna uji. [Pengaturan klien web Google](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) · [Konfigurasi kalender Ruang Redaksi](google-kalender-reporter.md)
- Akses `https://dashboard-tim.pandanganjogja.com/healthz` dari luar server. Harapkan HTTP 200. Pasang pemantauan ke alamat ini. Respons 503 berarti layanan gagal membaca basis data. Periksa `journalctl -u ruang-redaksi` bila layanan gagal mulai.
- Masuk melalui halaman utama sebagai Admin tim. Minta Widi dan Resti masuk, tetapkan profil keduanya, lalu kirim satu usulan uji dari HP Resti. Pastikan Widi bisa membukanya di laptop, menyetujuinya, dan memberi tugas. Coba alur kiriman dan pastikan sesi anggota lain hanya melihat data sesuai hak akses.
- Resti atau Gigih dapat menghubungkan kalender dari tugas reporter mendatang. Periksa acara serta pengingat 24 jam, 12 jam, dan 1 jam. Sinkronisasi berjalan saat profil reporter terbuka dan izinnya aktif. Google Kalender kemudian mengirim pengingat untuk acara yang sudah tersimpan.
- Produksi membuka ruang kerja melalui sesi Google. Tautan demo lama diarahkan ke halaman utama. Demo tersedia di localhost dan staging untuk pengujian. Draf pengguna tetap disimpan per browser dan origin.

## Cadangan, pemulihan, dan pembaruan

Simpan cadangan sebelum pembaruan dan secara berkala sesuai toleransi kehilangan data tim. Di bawah akun operator yang memiliki akses ke basis data dan direktori cadangan privat, jalankan:

```sh
sudo install -d -m 0700 /var/backups/ruang-redaksi
sudo env RUANG_REDAKSI_DB=/var/lib/ruang-redaksi/team.sqlite \
  /usr/local/bin/bun /opt/ruang-redaksi/current/backup.js \
  "/var/backups/ruang-redaksi/team-$(date -u +%Y%m%dT%H%M%SZ).sqlite"
```

Perintah mengambil snapshot konsisten bersama perubahan dalam WAL dan memeriksa integritas salinan. Berkas tujuan harus baru. Simpan salinan terenkripsi di lokasi lain dengan akses terbatas. Cadangan mencakup naskah, identitas, dan data sesi.

Uji pemulihan pada salinan di lokasi terpisah. Untuk pemulihan produksi, hentikan layanan, simpan basis lama bersama berkas WAL/SHM di lokasi privat, dan pasang snapshot sebagai `team.sqlite` pada direktori data bersih dengan kepemilikan serta izin yang sama. Mulai ulang layanan. Periksa health, login dan satu usulan yang seharusnya ada. Mengembalikan snapshot akan mengembalikan data dan penetapan akses ke waktu snapshot.

Untuk pembaruan, simpan nama direktori rilis aktif dan snapshot data terlebih dahulu. Ekstrak paket terverifikasi ke direktori rilis baru, alihkan symlink `current`, lalu jalankan `sudo systemctl restart ruang-redaksi`. Verifikasi kembali health dan akses tim. Jika perlu kembali, arahkan `current` ke rilis sebelumnya. Jika skema data sudah tidak kompatibel, lakukan pemulihan terencana dari cadangan sebelum pembaruan dengan mempertimbangkan kiriman baru sejak saat itu.
````

</details>

### 46. docs/staging.md

Sumber: [buka dokumen asli](docs/staging.md). Sidik isi: 3a3cf27a9ddf.

<details>
<summary>Staging Ruang Redaksi</summary>

```markdown
# Staging Ruang Redaksi

Buka [dashboard staging](https://staging-dashboard-tim.pandanganjogja.com) untuk menguji perubahan sebelum mengajukan rilis produksi.

| Peristiwa | Hasil |
| --- | --- |
| Pull request dibuka atau diperbarui | GitHub Actions memasang dependensi dari bun.lock, menjalankan tes, membangun aplikasi dan menguji paket rilis beserta pencadangan. |
| Perubahan masuk ke main | Setelah pemeriksaan lulus, Actions mengirim paket teruji ke staging. Job memeriksa HTTPS, kesehatan server dan inisialisasi login Google. |
| Rilis produksi | Pemilik Naminaths memberi persetujuan terpisah. Operator menggunakan prosedur rilis produksi. |

Staging menjalankan layanan `ruang-redaksi-staging.service` sebagai `rr-stage` pada loopback port 4440. SQLite tersimpan di `/var/lib/ruang-redaksi-staging/team.sqlite` dan bertahan saat rilis diganti. Akun dan peran uji dikelola di staging.

## Memasang ulang staging

1. Siapkan DNS A staging menuju EC2, reverse proxy CloudPanel ke `http://127.0.0.1:4440`, sertifikat HTTPS dan JavaScript origin staging pada klien Google.
2. Pada server dengan Bun di `/usr/local/bin/bun`, jalankan `sudo bash deploy/staging/install.sh /jalur/kunci-publik-staging.pub CLIENT_ID_WEB` dari commit yang sudah diperiksa. Skrip memasang akun Linux, perintah SSH terbatas, izin restart dan unit khusus staging.
3. Di GitHub atur variabel repository `GOOGLE_WEB_CLIENT_ID`. Dalam environment `staging` yang dibatasi ke main, simpan secret `STAGING_SSH_KEY` dan variabel `STAGING_KNOWN_HOSTS`. Ambil kunci host publik langsung dari konsol EC2 yang tepercaya.
4. Jalankan ulang workflow pada main. Periksa kedua job di tab Actions. Jika pemeriksaan lokal sesudah restart gagal, penerima mengembalikan paket sebelumnya bila tersedia. Pemulihan paket menggunakan database staging yang sama. Periksa log dengan `journalctl -u ruang-redaksi-staging.service`.

Environment GitHub `production` menetapkan Naminaths sebagai reviewer. Workflow ini hanya memiliki jalur deploy ke staging.
```

</details>
