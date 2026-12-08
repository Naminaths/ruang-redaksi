# Tinjauan tata letak Liputan

## Permintaan pengguna

Pengguna meminta peninjauan dan perapian halaman Liputan Widi dan anggota dengan design-taste-frontend. Tema gradasi yang sudah disetujui tetap dipakai. Tampilan harus rapi di desktop dan HP.

## Implementasi

Pemilih Usulan dan Proyek memakai gaya pemilih periode Beranda. Pemilih sejajar dengan Ajukan liputan di desktop dan mengisi baris tersendiri di HP. Judul usulan ditampilkan sebelum pengusul dan tanggal. Status dan tombol Tinjau usulan berada dalam satu kelompok. Catatan keputusan dibedakan secara visual dari alasan pengajuan.

Alur penugasan menempatkan tindakan di kepala bagian proyek. Jadwal dan tenggat berpasangan saat lebar mencukupi. Anggota dapat membuka detail dari baris tugas yang menampilkan pelaksana dan tenggat WIB. Penyesuaian memakai komponen shadcn/ui, ikon Lucide React, dan token tema yang tersedia.

## Verifikasi

Uji browser lokal memakai profil terpisah. Resti dapat mengajukan usulan, Widi menyetujui dan menolak usulan, dan Gigih membuka detail tugas yang diberikan Widi. Resti dapat membaca catatan keputusan. Proyek tampil sesuai pengusul dan penugasan. Pada lebar 320, 390, 768, 999, dan 1440 piksel, daftar dan formulir yang diuji tidak meluap mendatar dan kontrol berukuran minimal 44 piksel.

Pemeriksaan design-taste-frontend menemukan aturan halaman pemasaran yang masih terbuka, termasuk hero satu layar, navigasi yang simetris, dan tombol penutup. Pemeriksaan ukuran tombol, benturan elemen dan sapuan ukuran layar dalam laporan skill tidak menemukan masalah.
