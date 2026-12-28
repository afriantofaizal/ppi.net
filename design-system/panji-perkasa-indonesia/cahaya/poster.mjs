// poster.mjs <nama> : bingkai pertama video menjadi gambar diam, ditambah gambar kartu untuk layanan.
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
const here = dirname(fileURLToPath(import.meta.url)), akar = join(here, "../../.."), sharp = createRequire(join(akar, "package.json"))("sharp"), n = process.argv[2], src = join(here, "hasil", n + ".png"), out = (x) => join(akar, "public/media", x + ".webp"), mutu = { quality: 86, effort: 6, smartSubsample: true }
await sharp(src).webp(mutu).toFile(out(n))
if (n.endsWith("-kotak") && !/^(foto|arus)-/.test(n)) await sharp(src).extract({ left: 0, top: 80, width: 800, height: 640 }).webp(mutu).toFile(out(n.replace("-kotak", "-kartu")))
