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
