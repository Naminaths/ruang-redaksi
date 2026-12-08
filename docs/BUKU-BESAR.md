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
