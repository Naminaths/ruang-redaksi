# GitHub Actions dan staging Ruang Redaksi

Pengguna meminta tes dan build untuk setiap pull request serta deployment otomatis ke staging setelah merge ke main. Produksi memerlukan persetujuan pengguna.

Pengguna menyetujui subdomain staging-dashboard-tim pada EC2 yang sama dengan akun Linux, layanan, database dan kredensial deploy tersendiri. Pengguna menyetujui DNS staging, penambahan origin Google dan publikasi perubahan workflow di repository publik yang sekarang digunakan.

Workflow, penerima paket dan pemasang layanan disiapkan pada branch codex/ci-staging. DNS dan origin staging sudah disimpan. Konfigurasi dan cara memeriksa hasil rilis tersedia di docs/staging.md dan riwayat GitHub Actions.
