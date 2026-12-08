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
