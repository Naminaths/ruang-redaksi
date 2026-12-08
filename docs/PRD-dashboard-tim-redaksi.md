# PRD · Dashboard Tim Redaksi Pandangan Jogja

**Versi 1.1 · 8 Desember 2026.** Revisi atas rancangan 30 November menyelaraskan alur masuk dengan [keputusan akses tim](catatan/2026-12-08-ruang-kerja-tim.md).

**Keputusan pengguna.** Dashboard Tim Redaksi akan dirancang dan dibangun dari nol di branch baru. Pengguna menginginkan tampilan yang bersih dan sederhana seperti dashboard Tim Studio, serta aplikasi yang dapat berjalan mandiri dari Redaksi lama. Dokumen ini menjabarkan usulan cakupan versi pertama, perilaku produk dan cara mengujinya. Implementasi serta rilis merupakan tahap berikutnya.

## 1. Masalah dan hasil yang dituju

Reporter lapangan perlu mengetahui tugas berikutnya, melaporkan hambatan dan menyerahkan hasil dari ponsel. Jurnalis multiplatform perlu menelusuri bahan liputan, revisi naskah dan produk untuk tiap kanal pada penugasannya. Kepala Divisi perlu menemukan keputusan yang menunggu, membantu anggota yang terhambat dan memastikan setiap produk tercatat saat tayang. Ketiganya bekerja dari catatan liputan yang sama agar laporan mingguan dapat disusun dari pekerjaan yang sudah dicatat.

**Satuan keberhasilan MVP adalah satu liputan dari penugasan sampai rekap.** Contoh yang dipakai sepanjang perancangan adalah liputan pasar tradisional yang menghasilkan artikel Website dan video Instagram. Kepala harus bisa menjelaskan siapa yang mengerjakan liputan, versi mana yang mendapat persetujuan dan produk mana yang sudah terbit, meskipun tanggal tayang keduanya berbeda.

## 2. Arti “dibangun dari nol”

| Bagian | Persyaratan untuk aplikasi baru |
| --- | --- |
| Kode dan antarmuka | Branch baru memiliki titik masuk aplikasi, komponen, navigasi, gaya dan implementasi aturan editorial sendiri. Studio menjadi referensi visual. Setiap pustaka umum yang dipilih dideklarasikan sebagai dependensi aplikasi baru. |
| Layanan dan data | Aplikasi memiliki antarmuka layanan, skema penyimpanan, inisialisasi data kosong dan konfigurasi sendiri. Semua alur MVP berjalan tanpa mengimpor modul Redaksi lama, memanggil API lamanya, membaca basis data lamanya atau mengambil data dari penyimpanan browser lama. |
| Identitas dan portal | Pengguna masuk terlebih dahulu dengan Google. Akun baru menunggu persetujuan tanpa akses ke data kerja. Pengelola memilih akun yang sudah masuk dan menetapkan profil timnya. Keanggotaan, peran dan sesi diperiksa oleh aplikasi baru. Redaksi dan Studio memiliki sesi dan penyimpanan masing-masing. Portal pemilih tim dapat menaut ke alamat masuk Redaksi baru saat siap. |
| Menjalankan dan menguji | Instalasi, pengujian dan build menggunakan Bun serta lockfile Bun. Tim dapat menyiapkan admin pertama, anggota dan data contoh melalui prosedur aplikasi baru di lingkungan kosong. Pemeriksaan kemandirian ada pada uji 1 di bawah. |

Pemilihan framework, basis data dan struktur folder berada pada tahap desain teknis. Riwayat Git boleh berada di repository yang sama. Pemindahan akun atau arsip liputan lama, bila dibutuhkan, mempunyai keputusan dan proses tersendiri sebelum pergantian layanan.

## 3. Tim Redaksi dan hak akses

**Susunan tim yang ditetapkan pengguna**

| Anggota | Jabatan redaksi |
| --- | --- |
| Widi | Penanggung jawab divisi / Kepala Divisi |
| Nayu | Jurnalis multiplatform |
| Nuha | Jurnalis multiplatform |
| Aski | Jurnalis multiplatform |
| Resti | Reporter lapangan |
| Gigih | Reporter lapangan |

Tampilkan jabatan tersebut di direktori tim dan pemilih pelaksana agar Widi dapat membedakan penugasan. Untuk MVP, usulan akses dasar bagi kedua jabatan pelaksana mengikuti kepemilikan tugas dan pemberian akses per tugas. Kewenangan khusus untuk jabatan tertentu dapat ditambahkan jika alur redaksi memerlukannya. Nama dan jabatan merupakan data keanggotaan yang dapat diperbarui. Akun dan izin dikaitkan dengan identitas terdaftar.

**Hak dalam alur kerja**

| Pengguna | Pekerjaan yang diizinkan | Batas akses |
| --- | --- | --- |
| **Jurnalis multiplatform / reporter lapangan** | Ajukan liputan. Pada tugas miliknya, perbarui progres, laporkan hambatan, kirim bukti, tulis versi naskah, bagikan tugas dan kelola catatan narasumber. | Lihat tugas yang ditugaskan atau dibagikan kepadanya. Hak pelaksana berlaku untuk anggota yang ditunjuk pada tugas tersebut. |
| **Rekan penerima akses** | Baca tugas yang dibagikan, komentari tugas atau versi naskah, tandai selesai, atau buka kembali dengan alasan. | Hak ini berlaku per tugas. Progres, bukti, naskah, daftar penerima dan catatan narasumber dikelola oleh pelaksana atau Kepala divisi tugas. |
| **Penanggung jawab divisi / Kepala Divisi (Widi)** | Putuskan usulan, bagi pekerjaan, atur pelaksana dan jadwal, periksa bukti/naskah, catat publikasi, kelola target dan staf di divisinya. | Dapat membaca tugas serta rekap divisi lain dalam organisasi. Hak mengubah data dan membaca catatan narasumber terbatas pada divisinya. ACC naskah mensyaratkan pemeriksa berbeda dari pelaksana tugas dan penulis versi. |
| **Admin · Pengelola dashboard** (akun Google baku `timitpandanganjogja@gmail.com`) | Lihat ringkasan kerja dan aktivitas Widi serta anggota menurut pelaku di Beranda Admin. Kelola akses tim pada halaman yang sama. Buat atau ubah nama divisi, tunjuk Kepala, setujui profil editorial sesudah pemilik akun masuk dengan Google dan kelola status keanggotaan. | Peran administratif tidak memberikan hak ACC editorial atau akses ke catatan narasumber. |

Izin diperiksa oleh layanan pada setiap pembacaan dan perubahan. Beranda, pencarian, foto sumber, kalender, notifikasi, tautan langsung dan ekspor mengikuti izin yang sama. Hanya pelaksana tugas dan Kepala divisinya yang dapat membaca atau menyunting catatan narasumber terbatas.

## 4. Ruang kerja MVP

| Layar | Isi dan tindakan yang harus didukung |
| --- | --- |
| **Beranda** | Kepala melihat keputusan paling mendesak beserta tindakan untuk membukanya, lalu hambatan dan tenggat tim. Staf melihat satu tugas berikutnya dengan urutan prioritas revisi, terlambat, jatuh tempo hari ini, lalu tenggat terdekat. Tugas yang dibagikan terlihat di daftar tersendiri. Pilihan Hari ini, Pekan ini dan Bulan ini memakai waktu WIB. |
| **Liputan** | Tab **Usulan** memuat judul, alasan, pengusul, keputusan dan catatan Kepala. Tab **Proyek** menampilkan liputan, tugas yang dapat dilihat pengguna, PIC dan jumlah produk terbit dari jumlah yang direncanakan. Bila ada foto dari bukti reporter yang boleh diakses, buka sumber aslinya dari kartu. Kepala juga bisa membuat proyek langsung dari hasil rapat atau penugasan mendadak. |
| **Tugas** | Sediakan daftar dan pilihan Kanban untuk pekerjaan yang sama. Setiap baris memuat judul, PIC, tenggat, status dan tanda *Butuh bantuan* bila aktif. Dari detail, pengguna berwenang dapat mengatur alokasi, memperbarui progres, mengirim atau memeriksa bukti, berbagi akses, berkomentar, membuka versi naskah dan mengelola produk per kanal. |
| **Kalender terbit** | Pilih bulan atau tanggal untuk melihat produk dan kanalnya. Produk terjadwal memakai tanggal target, produk terbit menampilkan tanggal aktual. Pengguna dapat kembali ke tugas asal. Kepala dapat mengubah jadwal dan mencatat publikasi. |
| **Laporan** | Pilih rentang tanggal, cari berdasarkan judul, pelaksana atau liputan, saring status, buka tugas asal dan unduh CSV. Sajikan status pengerjaan, pemeriksaan hasil dan hambatan. Tampilkan target pekanan, satuan, angka target dan catatan capaian divisi. |

Dari header, pengguna dapat membuka notifikasi penugasan, berbagi, komentar, hambatan, tenggat lewat, pemeriksaan, revisi, pembukaan kembali dan terbit. Setiap pesan memiliki keadaan dibaca/belum dibaca dan tujuan yang diperiksa kembali saat dibuka. Pengelolaan divisi, pendaftaran staf dan penonaktifan anggota tersedia sesuai peran. Tugas aktif milik anggota yang dinonaktifkan ditandai untuk dialihkan.

## 5. Alur kerja dan aturan produk

**Usulan dan penugasan.** Jurnalis multiplatform, reporter lapangan atau Kepala mengajukan judul dan alasan. Kepala menyetujui atau menolak dengan catatan. Persetujuan menghasilkan tepat satu proyek yang tertaut ke usulan, termasuk ketika tindakan terkirim ulang. Kepala juga dapat membuat proyek langsung. Proyek yang belum memiliki tugas menampilkan tindakan *Buat penugasan*. Selanjutnya Kepala dapat menambahkan beberapa tugas ke proyek, masing-masing dengan satu pelaksana, hasil yang diminta dan tenggat. Satu tugas boleh dialokasikan ke beberapa tanggal. Perubahan PIC atau tenggat menyimpan alasan, pelaku dan waktu.

**Pekerjaan lapangan.** Pelaksana dapat memulai tugas, mencatat progres, meminta bantuan dan menyerahkan hasil berulang kali. Tiap kiriman menyimpan ringkasan dan satu tautan HTTPS opsional. Kepala dapat menerima hasil atau meminta perbaikan. Pemberian akses hanya kepada staf aktif sedivisi dan dapat dicabut per tugas. Komentar dapat ditujukan ke tugas atau ke versi naskah tertentu. Pembukaan kembali tugas memerlukan alasan yang tersimpan di riwayat.

**Empat keputusan yang harus bisa dibedakan di layar.**

| Kejadian | Dampak pada pekerjaan |
| --- | --- |
| **Tugas selesai** | Pelaksana, Kepala atau rekan penerima akses mencatat pekerjaan selesai. Hambatan dan riwayat pengerjaan sebelumnya tetap dapat ditelusuri. |
| **Bukti diterima** | Kepala mencatat hasil pemeriksaan terhadap kiriman tertentu. Reporter dapat membuka catatan perbaikan dan mengirim hasil berikutnya. |
| **Naskah disetujui (ACC)** | Pelaksana atau Kepala menyimpan naskah berformat sebagai versi. Versi terbaru dapat dikirim untuk diperiksa. Kepala yang memenuhi syarat memberi ACC atau meminta revisi dengan catatan. Versi lama, komentar dan keputusannya tetap terbaca. Versi baru memerlukan pemeriksaan baru. |
| **Produk terbit** | Setelah tayang di kanal, Kepala mencatat tanggal aktual dan URL HTTPS pada produk bersangkutan. Agenda mencatat publikasi yang telah dilakukan tim. |

**Publikasi per kanal.** Satu tugas dapat menghasilkan beberapa produk di Website, Kumparan, Instagram, TikTok dan Threads. Tiap produk menyimpan judul, format, kanal, versi naskah dan tanggal target. Produk boleh dijadwalkan sebelum ACC. Produk berstatus *Siap terbit* ketika merujuk ke versi terbaru yang disetujui. Untuk mencatat *Terbit*, versi itu harus masih berlaku, URL harus tersedia, dan tanggal aktual paling lambat hari ini WIB. Produk yang sudah tayang menyimpan versi, tanggal dan URL yang dipakai saat tayang. Perubahan pada produk lain tidak mengubah riwayat tersebut.

**Rekap.** Sebuah tugas masuk laporan bila tenggat atau salah satu alokasi kerjanya jatuh dalam rentang tanggal yang dipilih, termasuk kedua tanggal batas. Hitung satu baris per tugas. Kolom status menampilkan kondisi saat laporan dibuka. CSV mengikuti izin, rentang, pencarian, dan filter yang tampil di daftar. Jumlah produk terbit dihitung per produk berdasarkan tanggal terbit aktual. Pekan kerja pada agenda dihitung Senin–Minggu dalam zona Asia/Jakarta.

## 6. Arahan desain

- **Beranda Kepala** menonjolkan satu keputusan nyata, misalnya “Periksa naskah liputan pasar · versi 2”. Di bawahnya tampil antrean Aktif/Review dengan jumlah, nama pelaksana dan tenggat. Informasi pendukung muncul setelah daftar yang membutuhkan tindakan.
- **Beranda anggota** menempatkan tugas berikutnya dan tombol untuk membukanya di awal layar ponsel. Saat Resti bertugas di lapangan, tindakan yang ia perlukan bisa berupa *Laporkan hambatan* atau *Kirim bukti*. Saat Nayu menangani naskah, tindakan berikutnya bisa berupa *Kirim revisi*. Pilih tindakan berdasarkan tugas dan tahap pekerjaan anggota.
- **Acuan Studio** diterapkan lewat navigasi berikon dan berlabel, tipografi dengan hierarki yang jelas, permukaan putih, garis pemisah tipis dan aksen ungu untuk pilihan aktif. Pada desktop, pekerjaan utama dapat berdampingan dengan tenggat dan hambatan. Pada ponsel, urutkan dalam satu kolom. Foto liputan memakai sisi kiri kartu pada layar lebar dan bagian atas pada ponsel.
- **Keadaan yang perlu dirancang** mencakup hari tanpa tugas, usulan menunggu keputusan, produk terjadwal tanpa ACC, foto gagal dimuat, pengiriman gagal dan akses dicabut. Tampilkan konfirmasi setelah data tersimpan, pertahankan isian saat gagal, dan sediakan tindakan lewat tombol atau formulir bagi pengguna keyboard dan layar sentuh.

## 7. Skenario penerimaan

**Contoh penugasan untuk pengujian.** Widi menyetujui liputan pasar. Resti mendapat tugas wawancara dan berbagi akses ke tugas itu dengan Nayu. Nayu mendapat tugas kedua untuk menyiapkan naskah dan bahan publikasi Website serta Instagram. Ia bisa membuka bahan yang dibagikan Resti dan mengirim naskahnya sendiri untuk diperiksa Widi. Contoh ini dapat dijalankan dengan akun sintetis dari tiga jabatan dan data liputan rekaan.

| Uji | Kondisi dan hasil yang diharapkan |
| --- | --- |
| **1 · Kemandirian** | Dari checkout bersih branch baru, siapkan lingkungan uji dengan sumber aplikasi baru, konfigurasi sendiri dan penyimpanan kosong. Direktori aplikasi Redaksi lama serta layanan Redaksi lama dan Studio tidak tersedia di lingkungan itu. Instalasi, build dan pengujian melalui Bun berhasil. Buka alamat Redaksi langsung. Reporter dan Kepala memakai akun uji baru dalam dua sesi untuk menyelesaikan alur usulan sampai publikasi dan laporan. Setelah muat ulang, hasil keduanya tetap tersedia. |
| **2 · Akses dan pembagian tugas** | Pengguna baru berhasil masuk melalui Google dan melihat status menunggu. Permintaan data kerja dari akun itu ditolak. Sesudah pengelola menetapkan profilnya, anggota dapat membuka ruang kerja sesuai peran. Kepala membuat liputan langsung dari rapat dan menugaskan reporter. Tugas muncul di beranda reporter. Saat keanggotaan reporter dinonaktifkan, akses berhenti dan tugas aktif muncul untuk dialihkan. |
| **3 · Usulan dan hambatan** | Persetujuan yang terkirim dua kali menghasilkan satu proyek. Usulan yang ditolak menyimpan catatan Kepala. Dari ponsel reporter menandai hambatan pada tugas liputan. Kepala dapat membuka tugas yang sama dari beranda dan melihat penjelasannya. |
| **4 · Akses rekan** | Rekan yang diberi akses dapat berkomentar dan membuka kembali tugas selesai dengan alasan. Ia tidak dapat membaca catatan narasumber atau mengubah naskah. Setelah akses dicabut, tautan langsung dan notifikasi lama tidak lagi membuka isi tugas. |
| **5 · Pemeriksaan** | Reporter mengirim bukti dan versi pertama naskah. Kepala menerima bukti, tetapi meminta revisi naskah. Keduanya terlihat sebagai keputusan tersendiri. Kepala yang menjadi pelaksana atau penulis versi tidak dapat memberi ACC atas versi tersebut. Kepala yang memenuhi syarat dapat menyetujui versi kedua. |
| **6 · Dua kanal, dua hasil** | Kepala menjadwalkan artikel Website dan video Instagram dari versi kedua sebelum ACC. Keduanya menjadi *Siap terbit* setelah versi itu disetujui. Kepala mencatat artikel tayang. Video tetap *Siap terbit*. Saat versi ketiga disimpan, video kembali *Terjadwal* sampai ditautkan ke versi ketiga yang mendapat ACC. Artikel tetap menunjukkan versi kedua, tanggal aktual dan tautan aslinya. Pencatatan tayang ditolak untuk versi yang belum disetujui, URL kosong atau tanggal masa depan. |
| **7 · Laporan mingguan** | Tugas dengan alokasi Senin dan Selasa serta tenggat Rabu menghasilkan satu baris dalam laporan pekan itu. Setelah Kepala menyaring status dan mencari nama reporter, daftar dan CSV memuat tugas yang sama. Baris laporan membuka tugas asal. |
| **8 · Susunan tim dan lingkup pekerjaan** | Direktori menampilkan enam anggota dengan jabatan pada bagian 3. Dalam contoh di atas, Nayu dapat menyunting naskah pada tugas miliknya dan hanya memiliki hak rekan pada tugas wawancara Resti. Nuha, Aski dan Gigih baru memperoleh akses ke salah satu tugas itu jika ditugaskan atau menerima akses. |

## 8. Prioritas sesudah alur inti

| Kelompok | Posisi dalam perancangan |
| --- | --- |
| **Pendalaman fitur yang pernah tersedia** | Perencana mingguan seret-lepas, pengelompokan jenis liputan, beberapa tautan bukti per kiriman, modul rapat dan tindak lanjut, serta personalisasi profil dapat diprioritaskan setelah skenario MVP terpenuhi. Versi pertama sudah dapat mencatat keputusan rapat sebagai penugasan. |
| **Gagasan pengembangan** | Penyuntingan serentak, chat langsung, Gantt, transkrip wawancara, KPI historis dan peran Manager di atas Kepala Divisi membutuhkan keputusan produk tersendiri. |
| **Keputusan saat memulai branch** | Nama dan titik awal branch, lokasi aplikasi, framework, penyimpanan serta cara menyiapkan admin pertama. Kebutuhan izin tambahan per jabatan dan siapa yang berwenang memeriksa jika Widi menjadi penulis atau pelaksana masih terbuka. Dalam MVP, ACC untuk pekerjaan sendiri ditolak. |
| **Keputusan sebelum rilis tim** | Kebutuhan membawa akun atau riwayat lama, pemetaan hak bila ada impor, alamat rilis dan waktu mengarahkan portal ke aplikasi baru. Uji kemandirian dapat dilakukan sebelum keputusan rilis ini. |
