// olah-foto.mjs [adegan ...] : menyiapkan foto dengan warna aslinya. Ruangannya diredupkan sedikit, dan ungu malam hanya di sisi teks dan tepi.
// Hasilnya dua lapis per bingkai di foto-lebar/assets dan foto-kotak/assets: `-latar` (foto lengkap) dan `-orang` (siluet), supaya pita cahaya bisa lewat di antaranya.
import { createRequire } from "node:module"
import { mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
const here = dirname(fileURLToPath(import.meta.url)), sharp = createRequire(join(here, "../../../package.json"))("sharp")
const { adegan } = createRequire(import.meta.url)("./adegan.js")
const siluet = join(here, "foto/siluet"), pilih = process.argv.slice(2)
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }, mix = (a, b, t) => a + (b - a) * t
const NIGHT = [30, 4, 41]
async function satu(nama, bingkai) {
  const f = adegan[nama][bingkai], s = { ...adegan[nama], ...f.terang }, out = join(here, f.folder ?? `foto-${bingkai}`, "assets"); mkdirSync(out, { recursive: true })
  const [W, H] = f.ukuran, w = Math.round(f.lebar * W), h = Math.round((w * 1600) / 2400), X = Math.round(f.x * W), Y = Math.round(f.y * H)
  // Kanvas penuh dengan foto di posisinya. Di luar foto, tepinya ditarik lurus lalu ditutup warna malam.
  const taruh = async (img, ch) => {
    const kiri = Math.max(0, -X), atas = Math.max(0, -Y), lw = Math.min(w - kiri, W - Math.max(0, X)), lh = Math.min(h - atas, H - Math.max(0, Y))
    const { data } = await img.resize(w, h, { fit: "fill" }).extract({ left: kiri, top: atas, width: lw, height: lh }).extend({ left: Math.max(0, X), top: Math.max(0, Y), right: W - Math.max(0, X) - lw, bottom: H - Math.max(0, Y) - lh, extendWith: ch === 1 ? "background" : "copy", background: "#000" }).raw().toBuffer({ resolveWithObject: true })
    return data
  }
  const src = join(here, "foto", s.foto + ".jpg"), m1 = join(siluet, s.foto + ".png")
  const tajam = await taruh(sharp(src).removeAlpha(), 3), lunak = await taruh(sharp(src).removeAlpha().blur(s.kabur ?? 5), 3)
  const mask = await taruh(sharp(m1).toColourspace("b-w").extractChannel(0), 1)
  const M = new Float32Array(W * H); for (let i = 0; i < W * H; i++) { const y = (Math.floor(i / W) - Y) / h, x = ((i % W) - X) / w; M[i] = smooth(0.5, 0.96, mask[i] / 255) * (s.buang?.some(([a, b, c, d]) => x > a && x < c && y > b && y < d) ? 0 : 1); if (s.kertas?.some(([a, b, c, d]) => x > a && x < c && y > b && y < d)) { const p = i * 3, mx = Math.max(tajam[p], tajam[p + 1], tajam[p + 2]), mn = Math.min(tajam[p], tajam[p + 1], tajam[p + 2]); M[i] *= clamp(smooth(0.1, 0.22, 1 - mn / (mx + 1)) + 1 - smooth(110, 165, mx)) } }
  // Logo merek lain diratakan dari warna di kiri dan kanannya. Tulisan di baju digelapkan.
  for (const data of [tajam, lunak]) for (const [a, b, c, d] of s.hapus ?? []) { const x1 = Math.round(X + a * w), x2 = Math.round(X + c * w), y1 = Math.round(Y + b * h), y2 = Math.round(Y + d * h); if (x1 < 3 || x2 > W - 4) continue; for (let y = Math.max(0, y1); y < Math.min(H, y2); y++) for (let c3 = 0; c3 < 3; c3++) { const rata = (x0) => { let j = 0; for (let k = -3; k <= 3; k++) j += data[(y * W + x0 + k) * 3 + c3]; return j / 7 }; const A = rata(x1), Z = rata(x2); for (let x = x1; x <= x2; x++) data[(y * W + x) * 3 + c3] = mix(A, Z, (x - x1) / (x2 - x1)) + (Math.random() - 0.5) * 5 } }
  for (const [a, b, c, d, putih] of s.redup ?? []) for (let y = Math.max(0, Math.round(Y + b * h)); y < Math.min(H, Y + d * h); y++) for (let x = Math.max(0, Math.round(X + a * w)); x < X + c * w; x++) { const q = (y * W + x) * 3, l = 0.3 * tajam[q] + 0.59 * tajam[q + 1] + 0.11 * tajam[q + 2], ab = tajam[q] - tajam[q + 2], sat = 1 - Math.min(tajam[q], tajam[q + 1], tajam[q + 2]) / (Math.max(tajam[q], tajam[q + 1], tajam[q + 2]) + 1); if (l > (putih ? 44 : 24) && ab < 34 && (!putih || sat < 0.32)) for (let k = 0; k < 3; k++) tajam[q + k] = 24 + (Math.random() - 0.5) * 5 }
  const m8 = Buffer.from(M.map((v) => v * 255)), R = Math.round(H * 0.022)
  const kabur = async (sg) => (await sharp(m8, { raw: { width: W, height: H, channels: 1 } }).blur(sg).toColourspace("b-w").extractChannel(0).raw().toBuffer())
  const tepi = await kabur(R * 0.55), latar = Buffer.alloc(W * H * 3), orang = Buffer.alloc(W * H * 4)
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
    const u = (x - X) / w, v = (y - Y) / h, p = i * 3, k = smooth(s.tajamDari - 0.06, s.tajamDari + 0.06, v)
    // Ruangan: warna asli, diredupkan supaya pita neon dan orangnya menonjol. `jenuh` di atas 1 menahan warna supaya tidak kusam.
    const alami = (rgb, terang, gamma, jenuh) => { const l = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2], L = Math.pow(clamp(l / 255), gamma) * terang * 255, k = L / Math.max(l, 1); return rgb.map((c) => clamp(L + (c - l) * k * jenuh, 0, 255)) }
    const bg = alami([0, 1, 2].map((c) => mix(lunak[p + c], tajam[p + c], k)), s.latar ?? 0.6, s.gammaLatar ?? 1.15, s.jenuh ?? 1.1)
    let fg = alami([tajam[p], tajam[p + 1], tajam[p + 2]], s.orang ?? 1, s.gammaOrang ?? 1.04, 1.02)
    // Pantulan neon tipis di tepi badan
    const rim = clamp((1 - tepi[i] / 255) * 2) * M[i], arah = 0.35 + 0.65 * smooth(0.1, 0.9, 1 - v); const n = (s.neon ?? 0.16) * rim * arah; fg = [fg[0] + 235 * n, fg[1] + 70 * n, fg[2] + 215 * n]
    const lay = f.pudar, F = !lay ? 1 : smooth(lay[0], lay[1], x / W) * (1 - smooth(lay[2], lay[3], x / W)) * smooth(lay[4], lay[5], y / H) * (1 - (s.lantai ?? 0.75) * smooth(lay[6], lay[7], y / H))
    for (let c = 0; c < 3; c++) { bg[c] = mix(NIGHT[c], bg[c], F); fg[c] = clamp(mix(NIGHT[c], fg[c], F), 0, 255); latar[p + c] = mix(bg[c], fg[c], M[i]); orang[i * 4 + c] = fg[c] }
    orang[i * 4 + 3] = M[i] * 255
  }
  await sharp(latar, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 95 }).toFile(join(out, `${nama}-${bingkai}-latar.webp`))
  await sharp(orang, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 95 }).toFile(join(out, `${nama}-${bingkai}-orang.webp`))
}
await Promise.all((pilih.length ? pilih : Object.keys(adegan)).flatMap((n) => ["lebar", "kotak", "penuh"].filter((b) => adegan[n][b]).map((b) => satu(n, b))))
