# Ruang Redaksi

Pratinjau lokal untuk Widi, Nayu, Nuha, Aski, Resti dan Gigih. Tombol nama di kanan atas memilih beranda. Semua nama tugas, naskah dan tenggat merupakan contoh untuk mencoba desain.

Jalankan dari direktori `apps/redaksi` dengan Bun.

```sh
bun install --frozen-lockfile
bun run dev
```

Buka [beranda Widi](http://127.0.0.1:4473/) atau [beranda Resti](http://127.0.0.1:4473/?anggota=resti). Parameter `anggota` juga menerima `nayu`, `nuha`, `aski` dan `gigih`. Contoh tugas mengikuti tanggal saat pratinjau dibuka dalam zona Asia/Jakarta. Perubahan contoh tersimpan untuk tanggal tersebut di browser dan asal web yang sama.

Untuk mencoba alur editorial, buka *Periksa naskah* sebagai Widi, minta revisi, lalu pindah ke Nayu. Ubah isi naskah dan kirim kembali untuk diperiksa. Reporter dapat membuka tugas lapangan untuk mencatat progres atau hambatan. Berbagi dan kepemilikan tugas pada tahap ini disimulasikan dengan data lokal. Login Google, data bersama dan hak akses di server merupakan bagian dari tahap operasional dalam [PRD](../../docs/PRD-dashboard-tim-redaksi.md).

Untuk menguji aturan model dan menghasilkan berkas statis di `dist/`, jalankan `bun run test` dan `bun run build`. Seluruh dependensi build tercantum di manifest serta lockfile aplikasi ini.

Foto Pasar Beringharjo karya PL09Puryono merupakan foto contoh berlisensi CC0. Font Source Sans 3 dikemas lokal berdasarkan SIL Open Font License. [Sumber foto](https://commons.wikimedia.org/wiki/File:Pasar_Bringharjo.jpg) · [Lisensi font](public/source-sans-3-LICENSE.txt)
