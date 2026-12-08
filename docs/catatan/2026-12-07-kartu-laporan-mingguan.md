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
