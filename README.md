# Ruang Redaksi

Dashboard kerja Tim Redaksi Pandangan Jogja. Ruang kerja bersama memakai login Google, persetujuan profil oleh pengelola, dan basis data di server. Demo dapat dibuka melalui `?mode=demo`. Jalankan `bun install --cwd apps/redaksi --frozen-lockfile`, lalu `bun run dev` dari akar repository. Pengujian tersedia melalui `bun run test` dan build melalui `bun run build`.

[Panduan aplikasi](apps/redaksi/README.md) · [PRD](docs/PRD-dashboard-tim-redaksi.md) · [Buku besar](BUKU-BESAR.md)

Untuk menyiapkan paket yang dapat dipasang di server, jalankan `bun run release`. Langkah pemasangan, pengaturan Google, pencadangan, dan pemulihan tersedia di [panduan produksi](docs/produksi.md).
