# Rancangan editor Tiptap untuk Ruang Redaksi

**Status — Disetujui dan diterapkan pada 8 Desember 2026.** Pengguna menyetujui rancangan tahap pertama dan meminta implementasi Tiptap khusus isi naskah, dengan draf beserta format yang tersimpan otomatis pada perangkat yang sama.

## Di mana editor muncul

Tahap pertama menggunakan Tiptap khusus pada **Isi naskah yang dikirim** di Detail tugas. Di sinilah anggota menulis artikel, Widi membaca versi tertentu, dan hasil persetujuan menjadi dasar publikasi.

| Bagian dashboard | Usulan |
| --- | --- |
| Detail tugas → Kirim naskah / Kirim revisi / Kirim versi baru | Anggota menyunting isi dengan Tiptap. Saat kembali ke tugas yang sama, anggota dapat melanjutkan draf lokal. Revisi baru dimulai dari versi kiriman sebelumnya. |
| Detail tugas → Baca naskah versi tertentu | Widi dan anggota yang berhak melihat versi tersebut mendapatkan tampilan baca dengan paragraf, subjudul, kutipan, dan tautan yang sama persis seperti kiriman. |
| Liputan → Alasan usulan dan Penugasan → Hasil yang diminta | Kedua kolom memakai isian teks biasa pada tahap pertama. |
| Ringkasan kiriman, catatan keputusan atau revisi, hambatan, dan catatan capaian | Usulan awal menggunakan teks biasa. Kolom ini umumnya cukup diisi satu atau dua kalimat. |

## Contoh tampilan anggota

Contoh isi dan nama tindakan berikut menggambarkan tugas “Pagi di Pasar Beringharjo” saat Nayu mengirim revisi.

```text
Pagi di Pasar Beringharjo
Kirim revisi

Isi naskah yang dikirim
┌────────────────────────────────────────────────────────┐
│ Paragraf ▾  │  B  I  │  Daftar  Kutipan  Tautan  │  ↶ ↷ │
├────────────────────────────────────────────────────────┤
│ Pintu kios pertama terbuka ketika lorong masih lengang. │
│                                                        │
│ Suara dari lapak batik                                 │
│ “Pagi begini kami baru mulai menata dagangan.”          │
└────────────────────────────────────────────────────────┘

Draf tersimpan di perangkat ini · 16.42 WIB

Ringkasan hasil       [Saya menambahkan kutipan pedagang.]
Tautan hasil (opsional) [                               ]
                                  [Tutup]  [Kirim revisi]
```

**Desktop.** Latar menulis putih, teks gelap rata kiri, ukuran awal 16–17 piksel, dan jarak baris sekitar 1,6. Gradasi tetap menjadi latar dashboard. Pilihan format aktif memakai aksen hijau Ruang Redaksi. Judul tugas ada di luar isi artikel sehingga penulis langsung mulai dari paragraf pertama.

**HP.** Area menulis memakai lebar panel. Baris alat berisi **Paragraf**, **Tebal**, **Miring**, dan **Lainnya**. Menu Lainnya memuat daftar, kutipan, tautan, urungkan, dan ulangi. Target sentuh minimal 44 piksel. Saat papan ketik muncul, paragraf dan kursor aktif tetap dapat digulir ke area yang terlihat. Menutup menu format mengembalikan fokus ke teks yang dipilih.

**Format MVP.** Paragraf, satu tingkat subjudul, tebal, miring, daftar berpoin atau bernomor, kutipan, tautan HTTPS, urungkan, dan ulangi. Tempelan dari Google Docs atau Word mempertahankan struktur yang didukung dan mengikuti tipografi Ruang Redaksi. Tombol memakai ikon Lucide, nama aksesibel berbahasa Indonesia, serta indikator aktif yang dapat dibaca dengan keyboard atau pembaca layar.

## Draf otomatis dan melanjutkan besok

**Saat menulis.** Setiap perubahan isi atau format memicu penyimpanan lokal. Usulan teknisnya adalah menulis ke IndexedDB segera setelah perubahan, menggabungkan perubahan yang datang selama penulisan sebelumnya, dan menyimpan versi terbaru secara berurutan. Saat pengguna menutup editor atau tab mulai masuk latar belakang, aplikasi segera mencoba menyelesaikan perubahan yang tertunda. Penutupan tab bukan satu-satunya pemicu simpan.

**Umpan balik.** Satu baris kecil di bawah editor menunjukkan **Menyimpan draf…** lalu **Draf tersimpan di perangkat ini · 16.42 WIB** setelah penulisan berhasil. Bila penyimpanan gagal, tampilkan **Draf belum tersimpan** dengan **Coba lagi**, pertahankan isian yang sedang terbuka, dan tampilkan waktu simpan terakhir yang berhasil. Penyimpanan draf berjalan tenang tanpa dialog konfirmasi pada setiap ketikan.

**Saat kembali.** Contohnya, Nayu menutup tab setelah melihat status tersimpan. Besok ia masuk dengan akun dan profil browser yang sama, membuka tugas itu, lalu memilih **Lanjutkan draf**. Editor memuat tulisan terakhir beserta subjudul, daftar, kutipan, dan tautannya. Jika belum ada draf, editor memakai isi versi tugas saat ini. Pemulihan mengandalkan data situs yang masih tersimpan di browser tersebut.

**Saat menutup atau mengirim.** **Tutup** menyimpan dan meninggalkan editor. Jika penyimpanan terakhir gagal, editor memberi kesempatan untuk mencoba lagi sebelum keluar. **Buang draf** tersedia sebagai tindakan terpisah dengan konfirmasi. Hanya **Kirim naskah** atau **Kirim revisi** yang mengirim versi untuk Widi. Setelah pengiriman berhasil dikonfirmasi, hapus salinan draf yang persis sesuai dengan kiriman. Jika kirim gagal, draf tetap tersedia saat tugas dibuka kembali.

**Jika tugas telah berubah.** Periksa akun, hak akses tugas, versi dasar naskah, dan status tugas saat hendak memulihkan draf. Jika anggota masih berhak tetapi versi dasar sudah berbeda, tampilkan pilihan **Lihat draf lama** dan **Buka versi terbaru** agar anggota dapat membandingkan dan menyalin bagian yang diperlukan. Perubahan dari dua tab perlu dideteksi sebelum menimpa salinan lokal yang lebih baru.

## Dari kiriman sampai keputusan Widi

1. Nayu membuka tugas naskah dan menulis atau memperbarui isi. Isi dan format tersimpan otomatis sebagai draf lokal milik Nayu.
2. **Kirim naskah** atau **Kirim revisi** mengirim isi berformat bersama ringkasan dan tautan hasil. Saat penyimpanan berlangsung, formulir terkunci. Jika gagal, **Coba lagi** memakai isi beserta format yang sama.
3. Widi membuka versi kiriman dalam tampilan baca. **Setujui naskah** atau **Minta revisi** mencatat keputusan pada versi yang dibaca. Setelah revisi dikirim, kedua versi beserta catatannya bisa dibuka kembali.
4. Saat naskah disetujui, penjadwalan produk per kanal tetap merujuk pada versi yang disetujui. Editor ini berada di alur kerja internal redaksi.

## Data dan integrasi yang diusulkan

- Gunakan Tiptap untuk React dengan StarterKit yang dikonfigurasi sesuai format MVP. Muat editor saat formulir penulisan dibuka agar Beranda dan Kalender tetap ringan. [Panduan React](https://tiptap.dev/docs/editor/getting-started/install/react) · [StarterKit](https://tiptap.dev/docs/editor/extensions/functionality/starterkit)
- Simpan dokumen berformat sebagai JSON Tiptap pada setiap kiriman dan simpan teks polos turunannya untuk kompatibilitas dengan alur tugas saat ini. Naskah lama yang berupa string dibaca sebagai teks literal dengan pemisah paragraf atau baris yang sama. Versi lama tetap dapat ditampilkan meski hanya punya teks polos. [Penyimpanan dokumen Tiptap](https://tiptap.dev/docs/editor/core-concepts/persistence)
- Pada data tim, server memvalidasi struktur, format yang diizinkan, tautan, dan batas isi naskah yang berlaku saat ini, yaitu 100.000 karakter teks. Simpan dokumen dan teks turunannya bersama dalam satu perubahan versi. Pemeriksaan pengiriman ulang perlu mencakup isi berformat agar perubahan tebal atau kutipan juga terdeteksi. Terapkan pembacaan yang sama pada data demo, dengan penyimpanan terpisah dari data tim.
- Simpan isi naskah dalam JSON Tiptap, waktu simpan, versi dasar, dan revisi lokal. Pisahkan draf menurut ruang kerja atau mode demo, identitas akun dan anggota, serta ID tugas. Pulihkan hanya untuk identitas yang cocok dan memiliki akses. Draf tetap tersedia melewati pergantian hari. Ringkasan pengiriman dan kolom lain mengikuti perilaku formulir yang sudah ada.

## Kriteria penerimaan setelah disetujui

- Kiriman yang memuat subjudul, kutipan, daftar, dan tautan terlihat sama saat Widi membukanya. Revisi mempertahankan versi dan format kiriman sebelumnya di riwayat.
- Kiriman kosong, termasuk paragraf kosong berformat, mendapat pesan di editor. Kegagalan simpan mempertahankan teks, format, dan ringkasan. Percobaan ulang hanya mencatat satu kiriman.
- Naskah lama bisa dibaca dan dijadikan dasar revisi. Akun yang hanya memiliki akses baca tetap dapat membaca dan mengikuti tautan tanpa memperoleh akses menyunting.
- Pada lebar 320 dan 390 piksel, alat dan isi bisa digunakan tanpa gulir mendatar. Pada desktop, pemformatan teks terpilih dapat dilakukan memakai mouse maupun keyboard.

- Anggota mengetik dan memformat naskah, melihat status tersimpan, menutup tab, lalu membuka kembali tugas keesokan harinya dengan akun, browser, dan perangkat yang sama. Isi terakhir beserta formatnya dapat dilanjutkan.
- Simulasikan kegagalan simpan lokal, gagal kirim, perubahan versi dari tab lain, dan pergantian akun. Pastikan status sesuai hasil penyimpanan, draf yang masih diperlukan dapat dipulihkan oleh pemiliknya, dan Widi baru menerima kiriman setelah anggota mengirim.

## Riwayat koreksi

Pada rancangan awal, draf diusulkan bertahan selama formulir terbuka dan cakupan editor masih ditanyakan. Pengguna kemudian menetapkan Tiptap khusus untuk isi naskah pada tahap pertama dan meminta draf otomatis yang dapat dilanjutkan besok di perangkat yang sama. Dokumen direvisi untuk ditinjau kembali sebelum implementasi. Pengguna kemudian menyetujui rancangan tersebut.

## Hasil implementasi dan verifikasi

Editor Tiptap tersedia pada formulir kiriman naskah anggota. Isi dan format disimpan ke IndexedDB per akun, profil anggota, tugas, versi, status dan mode ruang kerja. Draf yang sudah tersimpan dapat dibuka melalui **Lanjutkan draf**. Widi membaca versi yang dikirim oleh anggota. Ringkasan hasil dan catatan pemeriksaan tetap memakai isian teks biasa.

Uji browser di mode demo memulihkan subjudul tebal setelah tab ditutup dan tanggal dimajukan satu hari. Naskah muncul pada riwayat Widi setelah dikirim. Pengujian pada lebar 320 piksel memeriksa pemulihan dan pengiriman. Pada 390 piksel, pengujian memeriksa konflik dua tab, percobaan ulang setelah simulasi kegagalan penyimpanan lokal, dan konfirmasi buang draf. Pengujian API tim dengan basis data sementara memeriksa validasi isi, format per versi, dan pengiriman ulang. Seluruh 34 pengujian Bun lulus dan build produksi berhasil.

## Koreksi tampilan editor

Pengguna menilai tampilan awal terlalu kuno dan meminta Tiptap UI yang elegan dan modern. Toolbar buatan awal diganti dengan komponen Toolbar, ToolbarGroup, dan ToolbarSeparator resmi dari Tiptap UI. Penyesuaian desain memakai area naskah putih, huruf serif untuk membaca dan menulis, serta status draf pada tepi bawah editor. Di HP, tombol Lainnya membuka perintah tambahan. [Referensi Simple Editor](https://tiptap.dev/docs/ui-components/templates/simple-editor)

Pratinjau browser pada lebar 1280, 390, dan 320 piksel menunjukkan toolbar dapat digunakan tanpa luapan horizontal. Pengujian memulihkan draf setelah tab ditutup, membaca format pada kiriman Widi, mendeteksi dua tab yang menyunting draf yang sama, dan mencoba ulang penyimpanan lokal yang gagal.

## Baca naskah di Detail tugas

Pengguna meminta tampilan baca Widi dan anggota mengikuti editor Tiptap UI, mempertahankan format kiriman, dan nyaman di desktop serta HP. Setiap versi kini memiliki lembar baca dengan judul yang dapat dibuka melalui sentuhan atau keyboard. Naskah awal ditampilkan terbuka. Isi menggunakan huruf serif editor, lebar baris terbatas, dan padding responsif.

Uji browser di mode demo memakai profil Widi dan Nayu pada lebar 1280, 390, dan 320 piksel. Subjudul, tebal, miring, kutipan, daftar dengan nomor awal, tautan panjang, baris baru, dan paragraf kosong terjaga. Kiriman lama berupa teks polos serta naskah awal dapat dibaca. Lembar dan dialog muat tanpa gulir horizontal pada semua ukuran yang diuji.

## Riwayat kiriman naskah

Pengguna meminta versi terbaru, status pemeriksaan dan catatan revisi Widi mudah dibedakan di Detail tugas Widi serta anggota. Kiriman kini diurutkan dari nomor versi tertinggi dan kiriman paling atas mendapat label Terbaru. Setiap kiriman menampilkan status dengan ikon dan teks, ringkasan dari pengirim, dan lembar Baca naskah versi tersebut. Catatan revisi dan persetujuan diberi judul sesuai keputusan serta nama pemeriksa. Waktu kirim ditampilkan dalam WIB jika tercatat.

Verifikasi browser pada profil demo Widi dan Nayu mencakup versi terbaru yang menunggu pemeriksaan, versi sebelumnya yang disetujui, dan versi yang pernah diminta revisi. Catatan dan isi naskah tampil pada versi yang sesuai. Kartu dan dialog muat pada lebar 320, 390, dan 1280 piksel. Seluruh 34 tes Bun lulus dan build produksi berhasil.

## Bandingkan versi kiriman

Pengguna meminta Widi dan anggota dapat melihat teks yang ditambahkan dan dihapus setelah revisi dari riwayat kiriman. Jika sedikitnya dua kiriman memiliki isi naskah, tombol **Bandingkan versi** membuka dua versi terkini dan menyediakan pilihan pasangan versi lain dari tugas tersebut. Teks ditampilkan satu kolom dengan tambahan bergaris bawah serta penghapusan bercoret. Perbandingan memakai isi teks naskah lama maupun Tiptap, mengabaikan perubahan format saja, dan menampilkan keterangan ketika kedua teks sama. Untuk perombakan besar, tersedia perbandingan per baris atau kedua teks secara utuh.

Uji browser memakai profil demo Widi dan Nayu pada lebar 320, 390, dan 1280 piksel. Pengujian mencakup pasangan bawaan, pergantian pasangan, teks identik, tambahan dan penghapusan, pembukaan dengan keyboard, serta riwayat satu kiriman. Seluruh 37 tes Bun lulus.

## Navigasi antarperubahan

Pengguna meminta Widi dan anggota dapat langsung melompat ke teks yang ditambah atau dihapus melalui tombol Sebelumnya dan Berikutnya di Bandingkan versi. Panel menampilkan jumlah perubahan. Berikutnya membawa pembaca ke perubahan pertama, kemudian maju sesuai urutan teks. Setiap tambahan dan penghapusan merupakan satu tujuan. Bagian aktif diberi garis tepi serta nomor urut. Bilah navigasi mengikuti guliran di dalam dialog. Posisi diatur ulang ketika pasangan versi berganti.

Uji browser di mode demo menggunakan Widi dan Nayu dengan naskah panjang pada lebar 1280, 390, dan 320 piksel. Pemeriksaan memastikan enam tujuan berurutan terlihat di bawah bilah, pembaca dapat mundur melalui keyboard, dan kartu muat tanpa gulir horizontal. Batas awal dan akhir, perubahan tunggal, teks identik dan pergantian pasangan versi juga diuji. Semua 37 tes Bun lulus dan build produksi berhasil.

## Filter jenis perubahan

Pengguna meminta filter semua perubahan, hanya teks yang ditambahkan, atau hanya teks yang dihapus, beserta navigasi yang mengikuti pilihan tersebut untuk Widi dan anggota. Panel dibuka dengan Semua perubahan. Teks sekitar tetap terlihat. Penghitung, penyorotan dan kedua tombol navigasi memakai hasil filter yang sama. Saat jenis perubahan diganti, posisi kembali ke awal. Pilihan filter dipertahankan saat pasangan versi diganti selama panel terbuka. Jika tidak ada bagian yang cocok, panel menampilkan pesan dan menyembunyikan navigasi.

Uji browser dengan Widi dan Nayu pada lebar 1280, 390, dan 320 piksel memeriksa ketiga pilihan, urutan maju dan mundur, batas navigasi, teks sekitar, pergantian pasangan versi dan lebar dialog. Kasus satu jenis perubahan juga diuji untuk kedua pesan hasil kosong. Seluruh 37 tes Bun lulus dan build produksi berhasil.

## Jumlah bagian pada filter

Pengguna meminta jumlah tambahan dan penghapusan langsung terlihat sebelum Widi atau anggota memilih filter. Tiga pilihan kini tampil bersamaan dengan jumlah bagian berdasarkan pasangan versi, termasuk angka nol. Satu bagian adalah satu tujuan navigasi pada hasil perbandingan. Memilih filter hanya menyaring isi dan tujuan navigasi. Mengganti pasangan versi menghitung ulang ketiga angka. Pada layar HP pilihan disusun vertikal.

Uji browser pada profil Widi dan Nayu di lebar 320, 390, dan 1280 piksel memeriksa angka tiap pilihan sebelum dan sesudah penyaringan, navigasi maju dan mundur, serta perubahan pasangan versi. Kasus tambahan tanpa penghapusan dan teks identik turut diverifikasi. Seluruh 37 tes Bun lulus dan build berhasil.

## Pilihan filter bernilai nol

Pengguna meminta pilihan filter dengan jumlah nol dinonaktifkan dengan angka tetap terbaca pada desktop dan HP. Ini menggantikan perilaku sebelumnya yang mengizinkan jenis kosong dipilih. Pilihan kosong kini memakai radio nonaktif dengan angka nol dan garis tepi putus-putus. Jika jenis pilihan pengguna kosong setelah pasangan versi diganti, panel menampilkan Semua perubahan selama ada perubahan lain. Jika teks identik, ketiga pilihan dinonaktifkan dan pesan teks identik tampil.

Verifikasi browser dengan Widi dan Nayu pada lebar 1280, 390, dan 320 piksel memeriksa klik, navigasi keyboard, hitungan nol, pergantian pasangan, dan tombol Berikutnya. Seluruh 37 tes Bun lulus dan build berhasil.

Pengguna kemudian meminta alasan singkat di bawah setiap pilihan bernilai nol. Keterangan sekarang menyesuaikan jenis filter dan terhubung ke pilihan lewat aria-describedby. Saat pasangan versi berubah, alasan ikut diperbarui. Pemeriksaan browser dengan Widi dan Nayu pada lebar 1280, 390, dan 320 piksel memastikan posisi keterangan tepat di bawah pilihan terkait pada kondisi semua, satu, atau tanpa filter nonaktif. Seluruh 37 tes Bun lulus dan build berhasil.
