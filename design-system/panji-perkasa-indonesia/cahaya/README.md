# Sumber gambar dan video

Semua gambar bergerak di `public/media` dibuat dari folder ini dengan [HyperFrames](https://github.com/heygen-com/hyperframes) 0.10.68 (skill-nya ada di `.claude/skills`). Telemetrinya dimatikan di `hf.sh`.

| Berkas | Isi |
| --- | --- |
| `cahaya.js`, `lebar/`, `kotak/` | Lukisan cahaya untuk layanan dan pita umum (`arus`). Yang dipakai di situs: fiber, wireless, V-SAT, dan `arus`. Perangkat dan keamanan sudah memakai foto, jadi hasilnya tidak perlu disalin ke `public/media` |
| `foto/*.jpg` | Lima foto asli |
| `foto/siluet/*.png` | Siluet orang, dari `siluet.swift` (Vision bawaan macOS, tanpa internet) |
| `adegan.js` | Posisi foto dan jalur pita neon tiap adegan |
| `pita.js`, `foto-lebar/`, `foto-kotak/` | Foto dengan pita neon yang mengitari orang, tepinya melebur ke ungu tua. Dipakai di banner beranda dan Cakupan |
| `foto-penuh/` | Semua sampul berfoto: foto 3:2 dan pita neon saja, tanpa bagian gelap. Gelapnya diatur di `app/globals.css` (`shade-side`) |

## Membuat ulang

```bash
node olah-foto.mjs      # menata cahaya foto, hasilnya di foto-*/assets
./foto.sh               # render semua foto, atau: ./foto.sh beranda
./cahaya.sh             # render semua gambar layanan, atau: ./cahaya.sh v-sat
./kemas.sh              # gambar diam, AV1, dan H.264 ke public/media
```

Perlu macOS dengan Google Chrome dan ffmpeg. Folder `hasil/` boleh dihapus setelah selesai.

## Mengganti foto

1. Simpan foto baru (2400 x 1600) di `foto/`, lalu `swiftc -O siluet.swift -o /tmp/siluet && /tmp/siluet foto/nama.jpg foto/siluet/nama.png`.
2. Ganti `foto:` di `adegan.js`, lalu atur `x`, `y`, `lebar`, dan titik `pita`.
3. Jalankan keempat perintah di atas.

## Asal foto

Dari Unsplash, lisensi gratis termasuk untuk pemakaian komersial. Orang di foto bukan karyawan atau pelanggan PPI.

| Berkas | Dipakai di | Fotografer | Halaman |
| --- | --- | --- | --- |
| `dua-karyawan.jpg` | Sampul beranda | DISRUPTIVO | unsplash.com/photos/iQ15DTx-63k |
| `rapat.jpg` | Banner dan sampul Perangkat jaringan | UX Indonesia | unsplash.com/photos/hv2DRoXTKxI |
| `rekan-kerja.jpg` | Banner dan sampul Keamanan jaringan | UX Indonesia | unsplash.com/photos/Rf6lwwbsZB4 |
| `keluarga.jpg` | Cakupan | Grab | unsplash.com/photos/uIKlD9dc_Bc |
| `tim-kantor.jpg` | Tentang kami | Fiqih Alfarish | unsplash.com/photos/N3Bf0ArT5J0 |

Yang diubah hanya terang ruangan, tepi yang melebur ke ungu tua, cahaya neon, dan logo atau tulisan merek lain di baju dan laptop. Wajahnya tidak diubah.
