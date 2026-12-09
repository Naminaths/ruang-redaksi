# GitHub Actions dan staging Ruang Redaksi

Pengguna meminta tes dan build untuk setiap pull request serta deployment otomatis ke staging setelah merge ke main. Produksi memerlukan persetujuan pengguna.

Pengguna menyetujui subdomain staging-dashboard-tim pada EC2 yang sama dengan akun Linux, layanan, database dan kredensial deploy tersendiri. Pengguna menyetujui DNS staging, penambahan origin Google dan publikasi perubahan workflow di repository publik yang sekarang digunakan.

Workflow, penerima paket dan pemasang layanan disiapkan pada branch codex/ci-staging. DNS dan origin staging sudah disimpan. Konfigurasi dan cara memeriksa hasil rilis tersedia di docs/staging.md dan riwayat GitHub Actions.

Verifikasi di EC2 dan GitHub pada 9 Desember 2026. [Tes PR pertama](https://github.com/Naminaths/ruang-redaksi/actions/runs/48240559150) lulus. Sesudah merge, [deploy pertama dari main](https://github.com/Naminaths/ruang-redaksi/actions/runs/48240681778) lulus, termasuk pemeriksaan HTTPS dan sesi anonim. Proses staging membuka `/var/lib/ruang-redaksi-staging/team.sqlite`. Proses produksi tetap menjalankan rilis `cb5597950e26` dengan database kerja terpisah. Kedua pemeriksaan kesehatan mengembalikan HTTP 200.
