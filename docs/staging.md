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
