# Memasang Ruang Redaksi di produksi

Paket memuat dashboard hasil build, server HTTP dan API, alat cadangan, serta konfigurasi systemd dan origin Google untuk **dashboard-tim.pandanganjogja.com** pada AWS EC2 dengan CloudPanel. Jalankan satu instans Bun dengan disk lokal persisten untuk SQLite. Folder rilis dapat diganti tanpa memindahkan data. Hosting yang hanya menyajikan berkas statis tidak menjalankan API ini.

## Konfigurasi EC2 yang aktif

Pada 9 Desember 2026, situs CloudPanel bertipe **Node.js** dengan **App Port 4439**. Layanan `ruang-redaksi.service` berjalan dengan akun `pandanganjogja-dashboard-tim` pada loopback dan diaktifkan saat boot. Layanan membaca SQLite kerja pada `/home/pandanganjogja-dashboard-tim/htdocs/dashboard-tim.pandanganjogja.com/.data/ruang-redaksi.sqlite`. Rilis aktif adalah `cb5597950e26` di `/home/pandanganjogja-dashboard-tim/rilis-redaksi/`. Untuk pemeliharaan instans ini, gunakan jalur dan port tersebut. Contoh pemasangan pertama di bawah ditujukan untuk server baru.

## Membuat paket

Dari akar repositori, gunakan Bun 1.4.4 dan `tar`:

```sh
bun install --cwd apps/redaksi --frozen-lockfile
bun run release
```

Isi `VITE_GOOGLE_CALENDAR_CLIENT_ID` dengan ID publik aplikasi web Google di lingkungan build atau di `apps/redaksi/.env.local`. Vite memasukkannya ke aplikasi kalender reporter. Bangun ulang paket jika ID kalender berubah. ID login dibaca server setiap kali layanan dimulai. Client secret tidak digunakan.

Untuk membangun ulang rilis `cb5597950e26`, gunakan lockfile dari commit rilis, Bun 1.4.4, serta ID klien publik dari proyek Google Cloud Ruang Redaksi untuk login dan kalender. SHA-256 arsip yang dipasang di EC2 adalah `cb5597950e26b89260899d92be444814e75b52b30aababeb3faa53cfa79eccfc`. Nama arsip build baru dapat berbeda karena metadata waktu pada tar. Untuk membandingkan isi, cocokkan nama dan SHA-256 setiap berkas di dalam kedua arsip.

Ambil arsip `artifacts/ruang-redaksi-<hash>.tar.gz` dan berkas `.sha256` pasangannya. Perintah rilis menjalankan tes aplikasi, membangun frontend dan server, mengekstrak paket ke direktori sementara, lalu menguji HTTP, sesi anonim, dan restart dari cadangan. Data kerja serta konfigurasi lokal tidak disertakan.

## Pemasangan pertama pada AWS EC2 dengan CloudPanel

Untuk sesi terminal manual, buka **EC2 → Instances** di AWS Console. Pilih instans dengan Public IPv4 `52.65.81.160`, lalu **Connect → EC2 Instance Connect**. Gunakan opsi IP publik dan nama pengguna Linux yang sesuai dengan instans. Setelah tersambung, periksa Bun, NGINX, layanan Ruang Redaksi, dan port 4438 sebelum memasang paket. [Panduan AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-methods.html)

1. Di pengelola DNS zona `pandanganjogja.com`, record A `dashboard-tim` sudah terverifikasi mengarah ke IP EC2 `52.65.81.160`. Pertahankan record `www` untuk situs kantor. Jika alamat publik instans berubah, perbarui record subdomain. Siapkan systemd dan Bun 1.4.4 sesuai arsitektur instans. Unit layanan menggunakan executable Bun di `/usr/local/bin/bun` yang dapat dibaca pengguna layanan. Izinkan trafik web 80 dan 443 di security group EC2 dan firewall server. Bun mendengarkan di loopback port 4438.
2. Salin arsip dan checksum ke direktori yang sama. Ganti `<hash>` pada contoh di bawah dengan nilai di nama berkas. Verifikasi dan ekstrak ke direktori rilis baru.

   ```sh
   arsip='ruang-redaksi-<hash>.tar.gz'
   ```

   Setelah variabel terisi nama arsip sebenarnya, jalankan:

   ```sh
   sha256sum -c "${arsip}.sha256"
   rilis="/opt/ruang-redaksi/${arsip%.tar.gz}"
   sudo mkdir -p "$rilis"
   sudo tar -xzf "$arsip" -C "$rilis"
   sudo chmod -R a+rX "$rilis"
   sudo ln -sfnT "$rilis" /opt/ruang-redaksi/current
   sudo install -m 0644 "$rilis/ruang-redaksi.service" /etc/systemd/system/ruang-redaksi.service
   ```

3. Pasang konfigurasi dari arsip. Isinya hanya origin yang disetujui dan ID publik klien login Google dari konfigurasi build. Pada instalasi pertama:

   ```sh
   sudo install -m 0600 "$rilis/ruang-redaksi.env" /etc/ruang-redaksi.env
   ```

   Unit menetapkan mode produksi dan jalur data `/var/lib/ruang-redaksi/team.sqlite` dengan `StateDirectory`. Pastikan disk tersebut persisten pada server pilihan tim.

4. Mulai Bun dan periksa layanan lokal:

   ```sh
   sudo systemctl daemon-reload
   sudo systemctl enable --now ruang-redaksi
   curl --fail --head http://127.0.0.1:4438/healthz
   ```

5. Di **CloudPanel → Sites → Add Site → Create a Reverse Proxy**, gunakan domain `dashboard-tim.pandanganjogja.com` dan tujuan `http://127.0.0.1:4438`. Jika subdomain sudah memiliki situs, periksa konfigurasinya sebelum mengganti target. Pada vhost subdomain, pastikan NGINX meneruskan `Host` publik (`proxy_set_header Host $host;`) dan menghormati `Cache-Control: no-store` untuk `/api/`. [Menambahkan situs di CloudPanel](https://www.cloudpanel.io/docs/v2/frontend-area/add-site/)

6. Setelah DNS mengarah ke EC2, buka situs tersebut di **SSL/TLS → Actions → New Let’s Encrypt Certificate → Create and Install**. Periksa bahwa HTTPS tepercaya dan `/api/session` memberi HTTP 200 untuk pengunjung yang belum masuk. [Sertifikat di CloudPanel](https://www.cloudpanel.io/docs/v2/frontend-area/tls/)

## Mengaktifkan Google dan menerima rilis

- Di Google Auth Platform, tambahkan `https://dashboard-tim.pandanganjogja.com` pada **Authorized JavaScript origins** untuk klien login dan kalender (jika berbeda). Aktifkan Google Calendar API di proyek klien kalender. Jika aplikasi OAuth berstatus Testing, masukkan akun tim yang perlu mengotorisasi kalender. Periksa status audience dan verifikasi scope sebelum membuka akses di luar pengguna uji. [Pengaturan klien web Google](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) · [Konfigurasi kalender Ruang Redaksi](google-kalender-reporter.md)
- Akses `https://dashboard-tim.pandanganjogja.com/healthz` dari luar server. Harapkan HTTP 200. Pasang pemantauan ke alamat ini. Respons 503 berarti layanan gagal membaca basis data. Periksa `journalctl -u ruang-redaksi` bila layanan gagal mulai.
- Masuk melalui halaman utama sebagai Admin tim. Minta Widi dan Resti masuk, tetapkan profil keduanya, lalu kirim satu usulan uji dari HP Resti. Pastikan Widi bisa membukanya di laptop, menyetujuinya, dan memberi tugas. Coba alur kiriman dan pastikan sesi anggota lain hanya melihat data sesuai hak akses.
- Resti atau Gigih dapat menghubungkan kalender dari tugas reporter mendatang. Periksa acara serta pengingat 24 jam, 12 jam, dan 1 jam. Sinkronisasi berjalan saat profil reporter terbuka dan izinnya aktif. Google Kalender kemudian mengirim pengingat untuk acara yang sudah tersimpan.
- Produksi membuka ruang kerja melalui sesi Google. Tautan demo lama diarahkan ke halaman utama. Demo tersedia di localhost dan staging untuk pengujian. Draf pengguna tetap disimpan per browser dan origin.

## Cadangan, pemulihan, dan pembaruan

Simpan cadangan sebelum pembaruan dan secara berkala sesuai toleransi kehilangan data tim. Di bawah akun operator yang memiliki akses ke basis data dan direktori cadangan privat, jalankan:

```sh
sudo install -d -m 0700 /var/backups/ruang-redaksi
sudo env RUANG_REDAKSI_DB=/var/lib/ruang-redaksi/team.sqlite \
  /usr/local/bin/bun /opt/ruang-redaksi/current/backup.js \
  "/var/backups/ruang-redaksi/team-$(date -u +%Y%m%dT%H%M%SZ).sqlite"
```

Perintah mengambil snapshot konsisten bersama perubahan dalam WAL dan memeriksa integritas salinan. Berkas tujuan harus baru. Simpan salinan terenkripsi di lokasi lain dengan akses terbatas. Cadangan mencakup naskah, identitas, dan data sesi.

Uji pemulihan pada salinan di lokasi terpisah. Untuk pemulihan produksi, hentikan layanan, simpan basis lama bersama berkas WAL/SHM di lokasi privat, dan pasang snapshot sebagai `team.sqlite` pada direktori data bersih dengan kepemilikan serta izin yang sama. Mulai ulang layanan. Periksa health, login dan satu usulan yang seharusnya ada. Mengembalikan snapshot akan mengembalikan data dan penetapan akses ke waktu snapshot.

Untuk pembaruan, simpan nama direktori rilis aktif dan snapshot data terlebih dahulu. Ekstrak paket terverifikasi ke direktori rilis baru, alihkan symlink `current`, lalu jalankan `sudo systemctl restart ruang-redaksi`. Verifikasi kembali health dan akses tim. Jika perlu kembali, arahkan `current` ke rilis sebelumnya. Jika skema data sudah tidak kompatibel, lakukan pemulihan terencana dari cadangan sebelum pembaruan dengan mempertimbangkan kiriman baru sejak saat itu.
