# Komponen antarmuka Ruang Redaksi

Pengguna meminta shadcn/ui diterapkan pada dashboard. Tampilan tetap bersih dan sederhana seperti dashboard Studio, ikon tetap memakai Lucide React, dan fitur yang sudah tersedia tetap berjalan.

Komponen Button, Badge, Input, Textarea dan Native Select dari registry shadcn/ui dipakai pada beranda, header, formulir liputan, detail tugas, publikasi, kalender, laporan dan notifikasi sesuai kebutuhan masing-masing. Tailwind CSS 4 dikompilasi dengan plugin Vite. Tema mengikuti warna dashboard dan komponen tetap memakai font Source Sans 3. CSS halaman mempertahankan tata letak dan jarak tanggal ke judul. Dialog native tetap menangani perilaku keyboard.

Pengujian browser memeriksa alur usulan hingga publikasi, filter laporan, CSV, kalender, pembacaan notifikasi dan pergantian profil. Verifikasi ponsel dan desktop juga mencakup jarak header dan luapan horizontal.
