/* Lima adegan foto. Posisi foto memakai pecahan lebar dan tinggi bingkai. `pudar`: kiri, kanan, atas, bawah melebur ke warna malam.
   Titik pita: [x, y, tebal, depan]. x dan y memakai pecahan foto, bukan bingkai. `depan` 1 berarti lewat di depan orang.
   `hapus`: kotak [x1, y1, x2, y2] berisi logo merek lain yang diratakan. `redup`: tulisan di baju yang digelapkan (angka 1 di belakang: hanya yang putih). `kertas`: buku putih yang bukan bagian orang. */
const LEBAR = [1920, 816], KOTAK = [1080, 1080];
/* Sampul: foto memenuhi bingkai 3:2, tanpa `pudar` dan tanpa peredupan ruangan (`terang` menimpa nilai adegannya). Gelap di sisi teks dan di belakang navbar diatur di CSS situs. */
const PENUH = { folder: "foto-penuh", ukuran: [1620, 1080], lebar: 1, x: 0, y: 0, pitaKiri: [-0.3, -0.2], terang: { latar: 1, gammaLatar: 1 } };
const adegan = {
  beranda: {
    foto: "dua-karyawan", tajamDari: 0.72, latar: 1, gammaLatar: 1, orang: 1.04, kabur: 3,
    hapus: [[0.375, 0.83, 0.43, 0.905]], redup: [[0.125, 0.74, 0.26, 0.86]],
    penuh: PENUH,
    pita: [[-0.3, 0.8, 0.1, 1], [-0.12, 0.86, 0.6, 1], [0.08, 0.915, 0.95, 1], [0.32, 0.925, 1.1, 1], [0.56, 0.885, 1.05, 1], [0.78, 0.79, 0.9, 1], [0.915, 0.64, 0.7, 1], [0.93, 0.48, 0.55, 0], [0.84, 0.405, 0.45, 0], [0.66, 0.41, 0.4, 0], [0.42, 0.455, 0.36, 0], [0.2, 0.47, 0.32, 0], [0.03, 0.43, 0.26, 0], [-0.1, 0.36, 0.14, 0], [-0.2, 0.3, 0.02, 0]],
  },
  smartconnect: {
    foto: "rapat", tajamDari: 0.1, latar: 0.66, gammaLatar: 1.4, kabur: 4, lantai: 1,
    penuh: PENUH,
    lebar: { ukuran: LEBAR, lebar: 0.62, x: 0.4, y: -0.02, pudar: [0.41, 0.58, 1.2, 1.3, -0.2, -0.1, 0.72, 0.945], pitaKiri: [0.34, 0.5] },
    kotak: { ukuran: KOTAK, lebar: 1.16, x: -0.12, y: 0.25, pudar: [-0.2, -0.1, 1.2, 1.3, 0.22, 0.42, 0.86, 1.02], pitaKiri: [-0.3, -0.2] },
    pita: [[-0.3, 0.78, 0.1, 1], [-0.1, 0.87, 0.6, 1], [0.12, 0.93, 0.95, 1], [0.36, 0.935, 1.05, 1], [0.58, 0.88, 1, 1], [0.725, 0.73, 0.8, 0], [0.77, 0.52, 0.6, 0], [0.73, 0.33, 0.5, 0], [0.64, 0.23, 0.42, 0], [0.52, 0.27, 0.38, 0], [0.42, 0.36, 0.36, 0], [0.3, 0.4, 0.3, 0], [0.18, 0.36, 0.1, 0]],
  },
  securenet: {
    foto: "rekan-kerja", tajamDari: 0.6, latar: 0.64, gammaLatar: 1.3, kabur: 6, lantai: 1, buang: [[0.25, 0, 0.45, 0.2]], kertas: [[0.19, 0.67, 0.43, 0.92]], redup: [[0.2, 0.47, 0.345, 0.698, 1], [0.2, 0.698, 0.262, 0.735, 1]], hapus: [[0.755, 0.72, 0.8, 0.79]],
    penuh: PENUH,
    lebar: { ukuran: LEBAR, lebar: 0.6, x: 0.42, y: -0.01, pudar: [0.43, 0.6, 1.2, 1.3, -0.2, -0.1, 0.74, 0.925], pitaKiri: [0.38, 0.54] },
    kotak: { ukuran: KOTAK, lebar: 1.12, x: -0.06, y: 0.25, pudar: [-0.2, -0.1, 1.2, 1.3, 0.2, 0.42, 0.86, 1.03], pitaKiri: [-0.3, -0.2] },
    pita: [[-0.3, 0.78, 0.1, 1], [-0.1, 0.88, 0.6, 1], [0.12, 0.935, 0.95, 1], [0.4, 0.955, 1.1, 1], [0.7, 0.95, 1.1, 1], [0.94, 0.86, 0.9, 1], [1.04, 0.66, 0.7, 1], [1.05, 0.46, 0.55, 0], [0.95, 0.33, 0.45, 0], [0.78, 0.27, 0.4, 0], [0.58, 0.29, 0.38, 0], [0.4, 0.33, 0.34, 0], [0.2, 0.32, 0.3, 0], [0.02, 0.26, 0.2, 0], [-0.12, 0.18, 0.02, 0]],
  },
  cakupan: {
    foto: "keluarga", tajamDari: 0.74, latar: 0.8, gammaLatar: 1.6, jenuh: 1.5, kabur: 4,
    kotak: { ukuran: KOTAK, lebar: 1.3, x: -0.06, y: 0.12, pudar: [-0.2, -0.1, 1.2, 1.3, 0.36, 0.56, 0.9, 1.03], pitaKiri: [-0.3, -0.2] },
    pita: [[-0.14, 0.78, 0.2, 1], [-0.02, 0.88, 0.7, 1], [0.14, 0.945, 0.95, 1], [0.36, 0.955, 1.1, 1], [0.58, 0.925, 1.05, 1], [0.76, 0.83, 0.85, 1], [0.84, 0.69, 0.65, 0], [0.81, 0.56, 0.5, 0], [0.69, 0.515, 0.42, 0], [0.52, 0.54, 0.38, 0], [0.34, 0.59, 0.34, 0], [0.18, 0.59, 0.3, 0], [0.05, 0.53, 0.2, 0], [-0.06, 0.45, 0.02, 0]],
  },
  tentang: {
    foto: "tim-kantor", tajamDari: 0.72, latar: 1, orang: 1.08, kabur: 1.5, gammaLatar: 1,
    hapus: [[0.334, 0.522, 0.366, 0.56]],
    penuh: PENUH,
    pita: [[-0.04, 0.8, 0.1, 1], [0.08, 0.875, 0.6, 1], [0.24, 0.915, 0.8, 1], [0.44, 0.93, 0.9, 1], [0.64, 0.91, 0.85, 1], [0.8, 0.83, 0.7, 1], [0.86, 0.7, 0.55, 0], [0.82, 0.57, 0.42, 0], [0.7, 0.5, 0.36, 0], [0.54, 0.48, 0.32, 0], [0.38, 0.47, 0.3, 0], [0.22, 0.44, 0.26, 0], [0.1, 0.38, 0.14, 0], [0.02, 0.32, 0.02, 0]],
  },
};
if (typeof module !== "undefined") module.exports = { adegan };
