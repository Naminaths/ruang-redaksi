# Ruang Redaksi

Halaman utama adalah ruang kerja bersama. Pengguna masuk dengan Google. Akun baru menunggu persetujuan pengelola akses sebelum dapat membaca atau mengubah pekerjaan redaksi. Penetapan profil menghubungkan akun Google ke nama dan jabatan yang telah ditentukan untuk Widi, Nayu, Nuha, Aski, Resti dan Gigih.

## Menjalankan di komputer pengembangan

Dari akar repository, jalankan perintah berikut.

```sh
bun install --cwd apps/redaksi --frozen-lockfile
bun run dev
```

[Buka ruang kerja](http://127.0.0.1:4473/) atau [buka demo Resti](http://127.0.0.1:4473/?mode=demo&anggota=resti). Demo menyimpan usulan contoh di browser dan memiliki pemilih profil. Ruang kerja memperoleh profil dari sesi server. Data yang pernah dicoba di demo tetap di browser tersebut.

## Login dan persetujuan akun

1. Isi konfigurasi lokal di `apps/redaksi/.env.local` dengan ID klien web Google dan daftarkan origin persis yang dipakai untuk login di **Authorized JavaScript origins**. Server menerima `GOOGLE_CLIENT_ID`. Jika kosong, server memakai `VITE_GOOGLE_CALENDAR_CLIENT_ID` yang sudah terpasang. Pengguna memberi izin kalender secara terpisah ketika ingin mengaktifkan pengingat reporter. [Penyiapan Google Identity Services](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)
2. Masuk dengan akun Google **timitpandanganjogja@gmail.com** untuk membuka **Beranda Admin**. Di sana Anda dapat melihat aktivitas Widi dan anggota, menyaring riwayat menurut pelaku, serta mengelola profil mereka di bagian **Kelola akses tim**. Server mengenali pemilik setelah Google memverifikasi identitasnya. Akun anggota lain yang baru masuk menunggu penetapan profil.
3. Jika tim memerlukan pengelola tambahan, jalankan `bun run members admin "email-pengelola"` di terminal server setelah orang tersebut masuk sekali. Untuk mencabut izin tambahan itu dan menutup sesinya, gunakan `bun run members revoke-admin "email-pengelola"`. Peran Admin pemilik terikat pada akun baku tim.

4. Pengelola membuka **Kelola akses tim**, memilih akun yang sudah masuk, lalu menetapkan profil editorial yang cocok. Profil Kepala Divisi memberi kewenangan editorial Widi. Pengelolaan akses kantor merupakan izin tersendiri. Akun yang menunggu belum dapat melihat usulan, tugas, produk, laporan, atau daftar akun lain.
5. Widi dan Resti kemudian membuka alamat ruang kerja yang sama dari perangkat masing-masing. Widi bisa membiarkan tab Liputan tetap terbuka. Tab yang terlihat memeriksa usulan baru kira-kira setiap 2,5 detik dan memuat perubahan saat pengguna kembali ke tab.

Server memverifikasi tanda tangan token Google, penerbit, ID klien, masa berlaku dan tantangan login dari browser, kemudian mencatat identitas Google berdasarkan `sub`. Server memeriksa sesi dan kewenangan pada permintaan data. [Verifikasi token Google](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token)

## Menjalankan untuk dua perangkat

Tim memerlukan satu alamat HTTPS yang menunjuk ke proses Bun dengan penyimpanan persisten. Ini dapat berupa mesin kantor dengan reverse proxy HTTPS atau layanan hosting yang mendukung Bun dan volume persisten. Alamat loopback pada HP mengarah ke HP itu sendiri.

- Atur `RUANG_REDAKSI_ORIGIN` ke origin HTTPS dashboard tanpa garis miring akhir. Daftarkan origin itu pada klien web Google. Jika proyek Google masih dalam mode pengujian, atur pengguna uji yang diperlukan pada proyek tersebut.
- Basis data SQLite bawaan berada di `.data/ruang-redaksi.sqlite` pada akar repository. Gunakan `RUANG_REDAKSI_DB` untuk memilih jalur pada volume persisten. Gunakan satu proses aplikasi untuk instalasi ini dan cadangkan basis data menggunakan mekanisme pencadangan SQLite.
- Jalankan `bun run build`, kemudian `bun run start`. Proses Bun melayani aplikasi dan API dari origin yang sama. Reverse proxy meneruskan ke `127.0.0.1:4438` serta mempertahankan header `Host` dari alamat publik. Port dan alamat dengar dapat diatur dengan `PORT` dan `HOST`.
- Untuk menguji versi hasil build di komputer sendiri, gunakan `bun run start` lalu buka alamat loopback yang dicetak. Agar login Google bekerja pada port tersebut, tambahkan juga origin itu ke klien Google.

Pendaftaran akun dan data redaksi terikat pada basis data instalasi yang digunakan. Pada instalasi kosong, pemilik membuka pengelolaan akses dengan masuk menggunakan akun Admin baku.

## Pemeriksaan

Jalankan `bun run test` untuk aturan editorial, autentikasi, dan izin server. Pemantauan tenggat Resti dan Gigih dijelaskan di [panduan Google Kalender](../../docs/google-kalender-reporter.md).

Foto Pasar Beringharjo karya PL09Puryono merupakan foto contoh berlisensi CC0. Font Source Sans 3 dikemas lokal berdasarkan SIL Open Font License. [Sumber foto](https://commons.wikimedia.org/wiki/File:Pasar_Bringharjo.jpg) · [Lisensi font](public/source-sans-3-LICENSE.txt)
