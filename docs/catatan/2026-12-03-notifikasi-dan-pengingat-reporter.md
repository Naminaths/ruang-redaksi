# Notifikasi dan pengingat penugasan reporter

Pengguna meminta Widi dan anggota membuka notifikasi penugasan, kiriman hasil, revisi dan publikasi dari header, menandainya dibaca serta membuka tugas terkait. Pengguna juga meminta Google Kalender mengingatkan reporter atas penugasannya dan mengonfirmasi bahwa Ruang Redaksi belum memiliki OAuth Client ID.

Lonceng menampilkan pesan sesuai profil dan akses tugas. Status baca disimpan per pesan dan profil di browser. Pembukaan pesan proyek memeriksa kembali akses pada data proyek terbaru. Dalam uji dua profil, Resti membaca penugasan, memuat ulang, membuka tugas dan menyerahkan hasil. Widi membuka kiriman dari notifikasi dan meminta revisi yang diterima Resti.

Untuk proyek dengan tenggat mendatang, Resti dan Gigih dapat membuka acara siap isi dari tugas masing-masing, mengatur pengingat, lalu menyimpannya di Google Kalender. Acara memakai tenggat dan waktu WIB. Implementasi awal menggunakan satu pengingat 30 menit sebelum tenggat. Setelah Client ID tersedia, jalur sinkronisasi atas persetujuan reporter dapat mengirim tenggat mendatang selagi profil terbuka dan izin sesi berlaku. Panggilan Calendar API diuji dengan respons simulasi. Konfigurasi dan batas penyimpanan lokal dijelaskan di [panduan Google Kalender](../google-kalender-reporter.md).

Pengguna mengganti pengingat 30 menit dengan tiga pengingat Google Kalender untuk setiap penugasan reporter, masing-masing 24 jam, 12 jam, dan 1 jam sebelum tenggat. Pengguna juga meminta konfigurasi OAuth untuk Ruang Redaksi. Pembuatan Client ID dan pengujian pengingat pada akun Google reporter masih perlu diverifikasi.

Pengguna mengonfirmasi penggunaan Helium. Proyek Google Cloud bernama Ruang Redaksi sudah dibuat menggunakan akun tim IT. Pada tahap ini Client ID OAuth belum terbit dan pengujian pengingat pada kalender reporter masih menunggu konfigurasi tersebut.

Pengguna mengizinkan penerimaan kebijakan OAuth Google. Setelah kebijakan diterima, Google Cloud mengonfirmasi pembuatan klien web OAuth Ruang Redaksi untuk origin lokal http://127.0.0.1:4473 dan http://localhost:4473. Pengguna meminta penambahan akun penguji ditunda. Pembuatan klien selesai, sedangkan verifikasi koneksi aplikasi dan pengiriman acara ke kalender reporter berlangsung terpisah.
