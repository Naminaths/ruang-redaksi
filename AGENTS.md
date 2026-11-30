<!-- codebase-memory-mcp:start -->
For structural codebase exploration, use the installed `codebase-memory` skill.
<!-- codebase-memory-mcp:end -->

## Runtime dan pengelola paket

- Gunakan Bun yang sudah dikonfigurasi pengguna sebagai runtime dan pengelola paket proyek ini. Jalankan skrip dengan `bun run <skrip>`, instal dependensi dengan `bun install`/`bun add`, dan jalankan paket sementara dengan `bunx`.
- Jangan memakai `npm`, `npx`, atau beralih ke pengelola paket lain secara otomatis. Jika `bun` tidak tersedia di PATH sesi agen, periksa instalasi Bun pengguna yang sudah ada dan gunakan executable tersebut; laporkan jika tetap tidak tersedia.
- Pertahankan lockfile Bun yang dipakai proyek. Jangan membuat atau memperbarui lockfile npm sebagai efek samping pekerjaan.

## Buku besar dan catatan pengguna

- Sebelum mengerjakan perubahan, baca `docs/catatan/arah-proyek.md` dan catatan sumber terkait. `BUKU-BESAR.md` adalah hasil gabungan dan pintu masuk riwayat; jangan menyunting hasil generator langsung.
- Pada setiap tugas dalam proyek ini, catat permintaan, koreksi, keputusan, alasan yang disampaikan, serta tindak lanjut pengguna ke `docs/catatan/YYYY-MM-DD-topik.md` menggunakan tanggal Asia/Jakarta. Gabungkan pembaruan topik/hari yang sama ke catatan tersebut. Jangan mengarang alasan yang belum disampaikan.
- Bedakan pernyataan pengguna dari usulan/analisis agen. Bedakan status permintaan, persetujuan, implementasi dan verifikasi. Jangan menganggap rencana sebagai fitur yang sudah tersedia.
- Jika keputusan mengubah arah, cakupan, prioritas, perilaku atau desain aktif, perbarui `docs/catatan/arah-proyek.md`. Beri rujukan ke catatan baru, sebutkan keputusan yang diganti, dan pertahankan riwayat koreksi.
- Simpan catatan baru dalam `.md` atau `.txt` di `docs/catatan/` agar otomatis menjadi sumber buku. Catatan lama tetap disimpan; buku adalah gabungan sumber saat ini, bukan pengganti riwayat Git.
- Catat hanya konteks yang relevan dengan proyek; jangan salin kredensial, token, password atau isi percakapan pribadi yang tidak terkait ke dokumentasi.
- Sebelum mengakhiri tugas yang menambah/mengubah catatan, jalankan `bun run notes:sync` lalu `bun run notes:check`. Jika gagal, laporkan kegagalannya, jangan menyatakan buku sudah sinkron.
- Pembaruan otomatis berkas bekerja saat `bun run dev` aktif dan saat `bun run build`. Di luar itu sinkronisasi dilakukan dengan perintah tadi. Aturan ini tidak memberi akses ke percakapan di luar proyek dan tidak mengotorisasi commit, push, atau deployment otomatis.
