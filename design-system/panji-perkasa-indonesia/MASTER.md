# Panduan merek dan desain Panji Perkasa Indonesia

Baca file ini sebelum mengubah tampilan. Kalau ada `pages/<nama-halaman>.md`, isinya mengalahkan file ini untuk halaman itu. Kalau file ini berbeda dari kode, kode di `app/globals.css` yang benar.

## Keputusan pemilik situs, jangan diganti

- shadcn/ui style Luma, base color dan theme Mist untuk abu-abu dan garis
- Ikon Hugeicons, bukan Lucide atau Heroicons
- Font Plus Jakarta Sans untuk semua teks
- Warna aksen merah muda `#F472B6`
- Tampilan elegan seperti situs IndiHome dan MyRepublic: sampul dan banner dari foto orang asli dengan pita cahaya neon, ditambah animasi dan video (24 Desember 2026)
- Orangnya harus foto asli. "Jangan buat seperti karakter kartun."
- Isi memakai konten yang sudah ada. "Jangan ditambah-tambahkan."

Yang sudah ditolak, jangan dipakai lagi:

- Garis serat warna-warni, latar biru tua dengan tombol oranye, dan umbul-umbul (arah Spektrum, Satu biru, Panji)
- Tampilan putih abu-abu dengan gambar satu warna, karena "tidak memiliki karakter atau brand guideline"
- "Planet PPI": lima warna terang, mainan 3D, dan kelopak besar, karena "terlihat norak"
- Orang bergaya ilustrasi atau kartun buatan AI
- Foto yang seluruhnya diwarnai ungu, karena "warna aset foto masih dominan ungu"

IndiHome dan MyRepublic hanya acuan cara kerjanya. Jangan menyalin gambar, warna khas, atau ilustrasi mereka.

## Gagasan merek

**Satu pita cahaya.** Koneksi PPI digambarkan sebagai pita neon yang masuk dari tepi gambar, lewat di belakang orang, lalu keluar di depan mereka. Di gambar ketiga koneksi, cahaya yang sama menjadi serat kaca, gelombang menara, dan jalur satelit.

Neonnya ditahan: utamakan foto orang, dan pakai lukisan cahaya hanya untuk hal yang memang berupa cahaya atau sinyal. Perisai dan router neon pernah dipakai di sampul Keamanan dan Perangkat, lalu diganti foto (25 Desember 2026).

## Warna

Satu keluarga warna. Jangan menambah warna per layanan.

| Token | Nilai | Dipakai untuk | Kontras |
| --- | --- | --- | --- |
| `--night` | `#1E0429` | Sampul, banner, kartu layanan, kepala tabel, panel penutup | Teks putih 19.0:1 |
| `--plum` | `#2E0A38` | Teks dan ikon di latar terang | 17,3:1 di putih |
| `--pink` | `#F472B6` | Tombol utama, ikon dan angka di latar gelap, ikon layanan di menu | Teks ungu tua 6,5:1 |
| `--soft` | `#F8F1F8` | Bidang terang selain putih: manfaat layanan, footer, ikon menu | Teks ungu tua 15.6:1 |

- Bidang gelap memakai `on-night`. Teks redup, garis, dan fokusnya ikut menyesuaikan. Kartu putih di atasnya memakai `on-paper`.
- `--night` sama persis dengan tepi gambar di `public/media`, kecuali yang `-penuh`. Kalau salah satunya diubah, sambungannya terlihat.
- Violet hanya ada di dalam gambar, tidak untuk teks atau tombol.
- Ikon layanan di menu berwarna `--pink` di atas `--soft` (permintaan pemilik, 28 Desember 2026). Kontrasnya hanya sekitar 2,4:1, jadi ikon seperti ini harus selalu ditemani nama layanannya. Token `--primary` bawaan shadcn adalah ungu tua, bukan merah muda.
- Teks di atas merah muda selalu ungu tua. Teks putih hanya 2,7:1.
- Tombol utama merah muda di latar apa pun. Tombol kedua: garis tepi (`outline`) di latar terang, `light` di latar gelap.
- Logo dipakai di atas putih, `--soft`, atau `--night`. Jangan di atas foto tanpa bayangan gelap.

## Gambar dan video

Semua ada di `public/media`. Sumber, cara membuat ulang, dan asal fotonya ada di `cahaya/README.md`.

| Nama | Ukuran | Dipakai untuk |
| --- | --- | --- |
| `foto-*-penuh` | 1620 x 1080 | Sampul beranda, Tentang kami, perangkat, dan keamanan di semua layar, tanpa bagian gelap di gambarnya |
| `foto-*-lebar` | 1920 x 816 | Banner perangkat dan keamanan di beranda mulai 1280px, ruang teks di kiri |
| `foto-*-kotak` | 1080 x 1080 | Yang sama di bawah 1280px, dan foto di Cakupan |
| `<layanan>-lebar`, `<layanan>-kotak` | 1600 x 680, 800 x 800 | Sampul fiber, wireless, dan V-SAT |
| `<layanan>-kartu` | 800 x 640 | Gambar diam kartu ketiga koneksi. Di beranda, `<layanan>-kotak` berputar di atasnya saat kartunya disentuh kursor |
| `arus-*` | 1600 x 680, 800 x 800 | Kontak, panel penutup, dan halaman 404 |

- Foto memakai warna aslinya: kulit, baju, dan ruangan. Di banner dan Cakupan, ruangannya diredupkan sedikit supaya pita neon menyala, dan ungu tua hanya di sisi teks dan tepi gambar. Wajah tidak diubah.
- Sampul berfoto (`-penuh`) tidak punya lapisan gelap di videonya, dan fotonya sampai ke tepi atas layar (permintaan pemilik, 28 Desember 2026). Gelapnya hanya dari CSS: `shade-side` di `app/globals.css`, dengan `--side` untuk lebar gelap di sisi teks dan `--nav` untuk kadar gelap di belakang navbar. Foto perangkat dan keamanan terang, jadi `--nav`-nya lebih tinggi. Kadarnya jangan dikurangi tanpa mengukur ulang: batas kontras tulisan menu 4,5:1.
- Pita tidak menutupi wajah atau tangan, dan ujungnya memudar sebelum teks.
- Logo dan tulisan merek lain di baju atau laptop dihilangkan.
- Orang di foto bukan karyawan atau pelanggan PPI, jadi jangan diberi nama, jabatan, atau kutipan. Foto tim PPI yang asli lebih baik, terutama untuk Tentang kami.
- Setiap video punya gambar diam `.webp` yang sama dengan bingkai pertamanya, versi AV1, dan versi H.264.
- Video dipasang lewat `Cover`: baru diunduh saat terlihat, berhenti saat keluar layar, dan tidak diunduh kalau pengunjung memilih gerak minimal atau hemat data.
- Video berputar tanpa tombol play/pause (permintaan pemilik, 25 Desember 2026). Karena itu geraknya harus tetap pelan dan tanpa kedipan.
- Gambar tidak pernah menjadi satu-satunya pembawa informasi, jadi disembunyikan dari pembaca layar.

## Navbar

- Di puncak halaman: tanpa latar di atas sampul (`on-cover`), ikut tergulung bersama halaman. Gelap di belakangnya milik sampul (`shade-nav` atau `shade-side`), bukan milik navbar.
- Saat digulir ke atas: turun sebagai bar putih mengambang dengan sudut `rounded-2xl` (permintaan pemilik), begitu juga daftar layanannya. Tombol di dalamnya `rounded-xl`. Saat digulir ke bawah: naik lagi.
- Navbar hanya berisi logo, menu, dan tombol bahasa EN | ID (permintaan pemilik, 28 Desember 2026), tanpa tombol telepon (permintaan pemilik, 24 Desember 2026). Nomor telepon ada di sampul, menu HP, penutup halaman, dan footer.
- Tombol EN | ID tampil di semua ukuran layar, juga di HP. Bahasa yang aktif tebal, yang lain agak redup (85%) supaya tetap 4,5:1 di atas foto. Di HP nama perusahaan dua baris supaya semuanya muat sampai lebar 320.
- Bar yang tersembunyi tetap muncul kalau dicapai dengan tombol Tab atau menunya sedang terbuka.
- Tinggi 76px mulai 1024px, 64px di bawahnya. 88px dinilai terlalu besar, 64px terlalu kecil. Kalau diubah, ubah juga `pt-16 lg:pt-19` di `PageHeader`, `FormHeader`, dan beranda.
- Setiap halaman harus dibuka dengan sampul gelap. Tanpa itu tulisan navbar tidak terlihat.

## Dua bahasa

- Indonesia di alamat utama (`/kontak/`), Inggris di bawah `/en/` dengan alamat berbahasa Inggris (`/en/contact/`). Pasangan alamatnya ada di `lib/i18n.ts`.
- Bahasa bawaan Indonesia. Situs tidak menebak bahasa dari browser dan tidak memindahkan pengunjung sendiri.
- Isi kedua bahasa harus setara. Setiap kali satu diubah, ubah juga yang lain. TypeScript menolak build kalau ada teks yang belum punya pasangan.
- Teks Inggris memakai kalimat pendek dan kata umum: "delay", bukan "latency"; "location" atau "site", bukan "premises". Nama merek dan alamat kantor tidak diterjemahkan.
- Setiap kalimat baru dicek di lebar 320 dalam dua bahasa, karena panjangnya berbeda.

## Tata letak

- Layar pertama selalu sampul gelap selebar layar dengan teks putih di kiri (`PageHeader`), atau dengan formulir di kanan (`FormHeader`) untuk Cakupan dan Kontak.
- Di beranda, tiga kartu lokasi menumpang di tepi bawah sampul. Judul kartunya harus masuk layar pertama di 1440 x 900.
- Urutan beranda: sampul, tiga lokasi, bukti (kalau datanya ada), alasan memilih PPI dalam huruf besar, perbandingan, perangkat dan keamanan, tanya jawab, lalu langkah dan formulir.
- Bagian isi memakai `Section`: judul di 4 kolom kiri, isi di 8 kolom kanan, latar putih. Bagian putih ini yang membuat sampulnya terasa kuat, jadi jangan menggelapkan semuanya.
- Judul bagian utama memakai `text-3xl lg:text-5xl`. Selang-seling ukurannya disengaja: jangan membuat semua bagian berbentuk sama.
- Halaman layanan: "Apa itu" sebagai pernyataan besar dengan gambar jalan sinyal (`SignalPath`), "Cocok untuk" bersanding dengan "Yang perlu disiapkan", lalu manfaat. Koneksi menampilkan dua manfaat pertama lebih besar, jadi urutan di `lib/services.ts` menentukan mana yang utama. Sampul perangkat dan keamanan memakai foto yang sama dengan bannernya di beranda.
- "Layanan lain" berupa link teks, bukan kartu bergambar, supaya tidak mengalahkan formulir di bawahnya.
- Halaman ditutup satu bidang gelap selebar layar (`RequestPanel`) berisi formulir dan nomor telepon.

## Huruf

- Judul utama halaman memakai kelas `display`, judul lain memakai `heading`. Keduanya ExtraBold (800).
- Judul utama paling banyak dua baris di 1280px ke atas dan tiga baris di HP 390px, kira-kira 45 huruf. Rinciannya masuk ke kalimat di bawahnya.
- Teks isi 18px, teks pendukung minimal 15px, isian formulir minimal 16px.
- Panjang baris paling besar `max-w-2xl`.

## Fokus dan gerak

- Gaya fokus diatur satu kali di `app/globals.css`. Jangan menambah gaya fokus per komponen.
- Garis cahaya di `SignalPath` tergambar mengikuti gulir, dari luar ke dalam gedung. Tidak berputar sendiri.
- Gerak lain yang dipakai: video sampul dan banner. Tiga kartu di beranda tidak bergaris bawah (permintaan pemilik, 28 Desember 2026): saat kursor di atasnya atau difokus dengan keyboard, videonya berputar (`HoverVideo`) dan panahnya bergeser dan berubah warna. Di layar sentuh gambarnya diam dan panahnya tetap ada.
- Jangan menambah animasi muncul-dari-bawah di setiap bagian.
- Semua gerak berhenti kalau pengunjung memilih `prefers-reduced-motion`.

## Formulir

- Isian mengikuti layanan. Koneksi menanyakan lokasi; perangkat dan keamanan menanyakan kebutuhan (`request.need` di `lib/services.id.ts` dan `lib/services.en.ts`), dan alamat jadi tidak wajib.
- Pilihan layanan ada di paling atas, supaya yang berubah hanya kolom di bawahnya.
- Tombol menuju formulir koneksi memakai `checkLabel` di `lib/site.ts`: "Siapkan data lokasi" selama nomor WhatsApp kosong, "Cek ketersediaan" setelah diisi, karena baru saat itu formulirnya mengirim pesan. Perangkat dan keamanan memakai "Minta saran perangkat" dan "Minta saran keamanan".
- Setiap isian punya label. Yang tidak wajib diberi tulisan "(tidak wajib)".
- Tulis di atas tombol apa yang akan terjadi. Tanpa nomor WhatsApp, formulir hanya menyusun ringkasan (`canMessage` di `lib/site.ts`) dan tidak meminta nama atau nomor pengunjung.
- Tombol telepon selalu menampilkan nomornya.
- Hasil formulir dipisah dengan garis, bukan kartu di dalam kartu. Isinya boleh dipatahkan di mana saja, karena link peta tidak punya spasi.
- Pesan kesalahan memakai `--destructive` yang digelapkan, 7:1 di atas putih dan abu-abu.
- Isian diperiksa saat ditinggalkan, kecuali yang masih kosong. Kesalahan hilang begitu isinya benar.
- Lebih dari satu kesalahan: tampilkan ringkasan di atas formulir dan pindahkan fokus ke sana.
- Jangan pernah menulis "terkirim" kalau pesannya belum terkirim.

## Nama layanan dan link

- Istilah umum selalu disebut lebih dulu, nama merek di belakangnya lebih tipis: "**Wireless** WavesConnect Pro". Pakai komponen `ServiceName`.
- Tabel, pilihan di formulir, dan footer cukup memakai istilah umum.
- Nama merek disebut di kalimat pembuka halaman layanannya.
- Menu dibagi dua: "Koneksi internet", lalu "Perangkat dan keamanan".
- Tidak ada garis bawah di situs, juga tidak saat hover (permintaan pemilik, 28 Desember 2026). Link di isi halaman ditandai panah `LinkArrow` yang bergeser dan berubah warna saat hover atau ditekan, dan link telepon ditandai ikon telepon. Penandanya harus terlihat tanpa hover, karena layar sentuh tidak punya hover. Pengecualian: link di footer tanpa panah, hanya berubah warna saat hover menjadi `pink-700` (permintaan pemilik). Panahnya memakai `ArrowRight01Icon`.
- FAQ: saat hover latarnya jadi abu-abu muda, panahnya bergeser dan menyala. Selama jawabannya terbuka, panahnya tetap menyala.
- Warna panah link menunjukkan pasif dan aktif (permintaan pemilik, 28 Desember 2026): redup saat diam, menyala merah muda saat hover, difokus, atau ditekan. Diatur lewat `--arrow` dan `--arrow-active` di `app/globals.css`. Di latar gelap yang aktif memakai merah muda utama, di latar terang `pink-700` karena merah muda utama kontrasnya di bawah 3:1.
- Di HP, perbandingan disusun per kriteria, bukan per layanan.

## Isi

- Satu tombol berwarna aksen per kelompok aksi. Tombol di sebelahnya dan di header memakai gaya garis tepi.
- Hindari janji mutlak seperti "tanpa batas" atau "tanpa gangguan". Sebutkan syaratnya, misalnya jarak, cuaca, atau paket.
- Jangan mengarang angka, izin, atau pelanggan. Pakai komponen `Draft` untuk data yang belum ada.
