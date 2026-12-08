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
