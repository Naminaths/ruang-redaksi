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
