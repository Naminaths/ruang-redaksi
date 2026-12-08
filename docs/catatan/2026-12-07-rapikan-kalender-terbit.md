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
