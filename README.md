# Situs Panji Perkasa Indonesia

Pengganti situs lama di ppi.net.id. Dibuat dengan Next.js dan shadcn/ui (style Luma, abu-abu Mist, basis Radix), ikon Hugeicons, dan huruf Plus Jakarta Sans.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Yang perlu diisi sebelum tayang

Kotak oranye "Perlu diisi" di situs menandai data yang belum ada.

| Data | Tempat mengisi |
| --- | --- |
| Nomor WhatsApp, email, jam kerja | `lib/site.ts` |
| Kecepatan, SLA, lama pemasangan tiap layanan | `lib/services.id.ts` dan `lib/services.en.ts` |
| Daftar area terjangkau | `components/pages/coverage.tsx` |
| NIB, izin, nama pelanggan (tampil di beranda dan Tentang) | `credentials` dan `clients` di `lib/site.ts` |
| Cerita perusahaan | `components/pages/about.tsx` |
| Foto tim PPI yang asli (sekarang foto stok) | lihat `design-system/panji-perkasa-indonesia/cahaya/README.md` |

Selama nomor WhatsApp kosong, formulir tidak mengirim apa pun: hasilnya ringkasan untuk disampaikan lewat telepon, dan itu tertulis di atas tombolnya. Nama dan nomor pengunjung juga tidak diminta.

Setelah nomor WhatsApp diisi, tombol "Telepon (+62) ..." berubah menjadi "Konsultasi via WhatsApp", tombol "Siapkan data lokasi" menjadi "Cek ketersediaan", kolom nama dan telepon muncul, dan formulir membuka WhatsApp dengan pesan yang sudah tersusun.

Kalau semua data sudah lengkap, ubah `draft` menjadi `false` di `lib/site.ts`. Selama nilainya `true`, kotak oranye tampil dan Google diminta tidak mengindeks situs.

## Dua bahasa

Situs tersedia dalam bahasa Indonesia (alamat utama) dan Inggris (di bawah `/en/`). Tombol EN | ID di navbar membuka halaman yang sama dalam bahasa lain.

- Isi layanan: `lib/services.id.ts` dan `lib/services.en.ts`
- Isi halaman: `components/pages`. Teks kedua bahasa ada di bagian `copy` paling atas tiap file
- Teks kecil seperti tombol dan formulir: bagian `copy` atau `texts` di komponennya, di folder `components`
- Alamat halaman: `lib/i18n.ts`

Kalau mengubah satu bahasa, ubah juga pasangannya. `npm run build` gagal kalau ada teks yang belum diterjemahkan.

## Memasang di hosting

```bash
npm run build
```

Hapus folder `out` yang lama sebelum menjalankan perintah itu, karena iCloud bisa meninggalkan salinan seperti `index 2.html`. Lalu unggah seluruh isi folder `out`, termasuk file tersembunyi `.htaccess`. File itu mengalihkan alamat lama (`/contact-us`, `/product/...`) ke halaman baru dan menampilkan halaman 404 yang benar.

## Mengubah tampilan

- Warna dan huruf: `app/globals.css`
- Komponen shadcn: `components/ui`
- Warna merek dan warna tombol: bagian `:root` di `app/globals.css`
- Foto, gambar, dan video: `public/media`. Sumber, asal foto, dan cara menggantinya ada di `design-system/panji-perkasa-indonesia/cahaya/README.md`
- Tata letak bagian (judul kiri, isi kanan): `components/section.tsx`
- Panduan merek lengkap: `design-system/panji-perkasa-indonesia/MASTER.md`

Kalau mengganti isi gambar atau video, beri nama file baru. Browser menyimpan file lama sampai 30 hari.
