# Posisi logo pada kartu masuk

Pengguna meminta logo Pandangan Jogja diletakkan rata tengah di atas judul “Masuk ke ruang kerja”. Header kartu masuk kini menempatkan logo resmi di antara nama aplikasi dan judul. Ini menggantikan penempatan logo di bawah tombol pada kartu masuk tanggal 8 Desember.

Verifikasi lokal pada lebar 320, 669, dan 1440 piksel menunjukkan logo tepat di tengah kartu, berjarak 16 piksel dari judul, dan halaman muat tanpa gulir horizontal. Build berhasil dan 42 tes lulus.

## Pilih dashboard

Pengguna meminta dua pilihan sebelum login Google. Kartu membuka login Redaksi atau mengarahkan pengguna ke halaman masuk Studio. Alamat Studio disetel saat build dengan VITE_STUDIO_LOGIN_URL. Pada localhost, tujuan bawaan ialah halaman Studio lokal port 4427.

Pengguna menetapkan /studio/ pada domain dashboard yang sama dan meminta verifikasi kedua login di staging sebelum produksi. Callback Google Studio disetujui khusus staging.
