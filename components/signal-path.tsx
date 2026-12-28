import type { Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * Gambar garis: jalan sinyal dari luar sampai ke dalam gedung, untuk tiga layanan koneksi.
 * Garis cahayanya tergambar mengikuti gulir (`signal-*` di `app/globals.css`).
 *
 * Semua yang ditunjukkan sudah tertulis di `about.text`, jadi gambarnya disembunyikan
 * dari pembaca layar. Ada dua susunan, karena susunan lebar terlalu kecil di HP.
 */
const H = 408
const GROUND = 322

type Frame = {
  id: string
  w: number
  /** Sisi kiri dan lebar gedung tujuan. */
  bx: number
  bw: number
}
const WIDE: Frame = { id: "lebar", w: 1200, bx: 850, bw: 250 }
const NARROW: Frame = { id: "sempit", w: 520, bx: 318, bw: 166 }

const dim = { stroke: "white", strokeOpacity: 0.32, strokeWidth: 1.5 }
const faint = { stroke: "white", strokeOpacity: 0.22, strokeWidth: 1.5 }

/** Garis cahaya. Yang tebal punya tepi yang melebar tipis. */
function Light({ d, frame, className, width = 3.5 }: { d: string; frame: Frame; className?: string; width?: number }) {
  const stroke = `url(#sinyal-${frame.id})`
  return (
    <g className={className} stroke={stroke} strokeLinecap="round" strokeLinejoin="round">
      {width > 3 && <path d={d} pathLength={1} strokeWidth={width * 3.4} strokeOpacity={0.2} />}
      <path d={d} pathLength={1} strokeWidth={width} />
    </g>
  )
}

function Laptop({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 11} ${y - 18}h22v14h-22zM${x - 17} ${y}h34`} stroke="white" strokeOpacity={0.75} strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
}

/** Potongan gedung. Sinyal masuk lewat `entry`, naik (`up`) atau turun di satu jalur, lalu dibagi ke tiap lantai. */
function Building({ frame, floors, up = false, entry }: { frame: Frame; floors: number; up?: boolean; entry: string }) {
  const { bx, bw } = frame
  const height = 62
  const top = GROUND - floors * height
  const riser = bx + bw / 2
  const levels = Array.from({ length: floors }, (_, i) => top + i * height)
  const left = bx + bw * 0.2
  const right = bx + bw * 0.8
  return (
    <>
      <path d={`M${bx} ${GROUND}V${top}H${bx + bw}V${GROUND}`} {...dim} strokeOpacity={0.6} />
      {levels.slice(1).map((y) => <path key={y} d={`M${bx} ${y}H${bx + bw}`} {...dim} />)}
      <Light frame={frame} className="signal-in" d={`${entry}V${up ? top + 14 : GROUND - height + 14}`} />
      <Light
        frame={frame}
        className="signal-share"
        width={2.25}
        d={levels.map((y) => `M${riser} ${y + 14}H${left}v10M${riser} ${y + 14}H${right}v10`).join("")}
      />
      {levels.map((y) => (
        <g key={y}>
          <Laptop x={left} y={y + height - 12} />
          <Laptop x={right} y={y + height - 12} />
        </g>
      ))}
    </>
  )
}

/** Gedung lain di sepanjang jalan, sebagai ukuran jarak. */
function Street({ blocks }: { blocks: [x: number, width: number, height: number][] }) {
  return blocks.map(([x, width, height]) => (
    <path key={x} d={`M${x} ${GROUND}v${-height}h${width}v${height}`} {...faint} />
  ))
}

function Fiber({ frame }: { frame: Frame }) {
  const { w, bx, bw } = frame
  const wide = w > 600
  const riser = bx + bw / 2
  const y = GROUND + 30
  return (
    <>
      <Street blocks={wide ? [[70, 120, 96], [214, 78, 150], [316, 150, 70], [520, 96, 128], [640, 130, 84]] : [[28, 74, 92], [116, 52, 140], [184, 88, 66]]} />
      <path d={`M-300 ${y - 9}H${riser - 20}M-300 ${y + 9}H${riser - 20}`} {...faint} />
      <Light frame={frame} className="signal-out" d={`M${wide ? -40 : -300} ${y}H${riser - 14}`} />
      <Building frame={frame} floors={4} up entry={`M${riser - 14} ${y}Q${riser} ${y} ${riser} ${y - 14}`} />
    </>
  )
}

function Wireless({ frame }: { frame: Frame }) {
  const { w, bx, bw } = frame
  const wide = w > 600
  const tx = wide ? 170 : 74
  const top = 66
  const riser = bx + bw / 2
  const roof = GROUND - 3 * 62
  const ax = bx + 34
  const ay = roof - 44
  // Gelombang berjalan dari pemancar ke antena, makin lebar makin jauh.
  const count = wide ? 11 : 5
  const waves = Array.from({ length: count }, (_, i) => {
    const t = (i + 1) / (count + 1)
    const x = tx + (ax - 20 - tx) * t
    const y = top + (ay - top) * t
    const r = 12 + 15 * t
    return `M${x} ${y - r}q${r * 0.62} ${r} 0 ${r * 2}`
  })
  const legs = [0, 1, 2, 3, 4, 5].map((i) => {
    const y = top + 26 + i * 46
    const half = 7 + ((y - top) / (GROUND - top)) * 25
    return { y, half }
  })
  return (
    <>
      <Street blocks={wide ? [[290, 110, 74], [430, 76, 112], [534, 140, 58], [704, 88, 96]] : [[132, 56, 62], [204, 74, 92]]} />
      <path d={`M${tx} ${top}V${top + 26}M${tx - 7} ${top + 26}L${tx - 32} ${GROUND}M${tx + 7} ${top + 26}L${tx + 32} ${GROUND}`} {...dim} strokeOpacity={0.7} />
      <path d={legs.slice(0, -1).map((a, i) => { const b = legs[i + 1]; return `M${tx - a.half} ${a.y}L${tx + b.half} ${b.y}M${tx + a.half} ${a.y}L${tx - b.half} ${b.y}M${tx - b.half} ${b.y}H${tx + b.half}` }).join("")} {...dim} />
      <Light frame={frame} className="signal-wave" width={2.5} d={waves.join("")} />
      <circle cx={tx} cy={top} r={6} fill="var(--pink)" />
      <path d={`M${ax} ${roof}V${ay - 14}M${ax - 9} ${ay - 20}q-9 20 0 40z`} stroke="white" strokeOpacity={0.9} strokeWidth={2} strokeLinejoin="round" />
      <Building frame={frame} floors={3} entry={`M${ax} ${ay}H${riser - 12}Q${riser} ${ay} ${riser} ${ay + 12}`} />
    </>
  )
}

function Dish({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} stroke="white" strokeOpacity={0.9} strokeWidth={2 / scale} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 0V-22M-13 0H13" />
      <g transform="translate(0 -30) rotate(-42)">
        <path d="M-25 -9Q0 21 25 -9Z" fill="var(--night)" />
        <path d="M0 6V-17M-13 -9L0 -17L13 -9" strokeOpacity={0.7} />
        <circle cy={-18} r={2.5} fill="white" />
      </g>
    </g>
  )
}

function Satellite({ frame }: { frame: Frame }) {
  const { w, bx, bw } = frame
  const wide = w > 600
  const riser = bx + bw / 2
  const sx = wide ? 560 : 226
  const sy = 58
  const floors = 2
  const roof = GROUND - floors * 62
  const ax = bx + 48
  const far = wide ? 150 : 62
  return (
    <>
      <path d={wide ? `M-300 ${GROUND}Q-110 ${GROUND - 4} 0 ${GROUND - 34}Q90 ${GROUND - 118} 190 ${GROUND - 96}T400 ${GROUND - 40}T600 ${GROUND - 92}T${bx} ${GROUND - 20}` : `M-300 ${GROUND}Q-70 ${GROUND - 4} 0 ${GROUND - 38}Q46 ${GROUND - 104} 104 ${GROUND - 84}T212 ${GROUND - 36}T${bx} ${GROUND - 40}`} {...faint} />
      <path d={`M${sx} ${sy + 14}L${far + 34} ${GROUND - 40}`} stroke={`url(#sinyal-${frame.id})`} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="2 9" strokeLinecap="round" />
      <Dish x={far + 20} y={GROUND} scale={0.75} flip />
      <Light frame={frame} className="signal-out" d={`M${sx + 10} ${sy + 12}L${ax - 22} ${roof - 53}`} />
      <g transform={`translate(${sx} ${sy}) rotate(-14)`} stroke="white" strokeOpacity={0.9} strokeWidth={2} strokeLinejoin="round">
        <path d="M-11 -12H11V12H-11zM-11 0H-20M11 0H20M-62 -10H-20V10H-62zM20 -10H62V10H20z" />
        <path d="M-48 -10V10M-34 -10V10M34 -10V10M48 -10V10" strokeOpacity={0.5} />
      </g>
      <Dish x={ax} y={roof} />
      <Building frame={frame} floors={floors} entry={`M${ax} ${roof - 12}H${riser - 12}Q${riser} ${roof - 12} ${riser} ${roof}`} />
    </>
  )
}

/** Tulisan di gambar. `x` dan `y` dalam satuan bingkainya, `end` rata kanan. */
type Label = { text: Record<Lang, string>; x: number; y: number; end?: boolean }

const building = { id: "Gedung Anda", en: "Your building" }
const location = { id: "Lokasi Anda", en: "Your site" }
const antenna = { id: "Antena di atap", en: "Rooftop antenna" }
const satellite = { id: "Satelit di orbit", en: "Satellite in orbit" }

const drawings: Record<string, { Drawing: (props: { frame: Frame }) => React.ReactNode; wide: Label[]; narrow: Label[] }> = {
  "fiber-optic": {
    Drawing: Fiber,
    wide: [{ text: { id: "Serat kaca membawa data sebagai cahaya", en: "Glass fiber carries data as light" }, x: 70, y: 378 }, { text: building, x: 1100, y: 378, end: true }],
    narrow: [{ text: { id: "Serat kaca", en: "Glass fiber" }, x: 28, y: 372 }, { text: building, x: 484, y: 372, end: true }],
  },
  wireless: {
    Drawing: Wireless,
    wide: [{ text: { id: "Pemancar terdekat", en: "Nearest transmitter" }, x: 100, y: 344 }, { text: antenna, x: 850, y: 40 }, { text: building, x: 1100, y: 344, end: true }],
    narrow: [{ text: { id: "Pemancar", en: "Transmitter" }, x: 28, y: 344 }, { text: antenna, x: 484, y: 30, end: true }, { text: building, x: 484, y: 344, end: true }],
  },
  "v-sat": {
    Drawing: Satellite,
    wide: [{ text: satellite, x: 650, y: 34 }, { text: { id: "Antena parabola", en: "Dish antenna" }, x: 944, y: 146 }, { text: location, x: 1100, y: 344, end: true }],
    narrow: [{ text: satellite, x: 484, y: 34, end: true }, { text: location, x: 484, y: 344, end: true }],
  },
}

function Scene({ lang, slug, frame, labels, className }: { lang: Lang; slug: string; frame: Frame; labels: Label[]; className: string }) {
  const { Drawing } = drawings[slug]
  return (
    <div className={cn("relative", className)}>
      <svg viewBox={`0 0 ${frame.w} ${H}`} fill="none" className="block w-full overflow-visible">
        <linearGradient id={`sinyal-${frame.id}`} gradientUnits="userSpaceOnUse" x1="0" x2={frame.w} y1="0" y2="0">
          <stop stopColor="#a855f7" />
          <stop offset="0.75" stopColor="#f472b6" />
        </linearGradient>
        {/* Lebih panjang dari bingkainya, supaya sampai ke tepi panel di tablet. */}
        <path d={`M-300 ${GROUND}H${frame.w + 300}`} {...dim} />
        <Drawing frame={frame} />
      </svg>
      {labels.map(({ text, x, y, end }) => (
        <span
          key={text.id}
          className="absolute text-base leading-tight font-semibold lg:text-lg"
          style={{ top: `${(y / H) * 100}%`, ...(end ? { right: `${(1 - x / frame.w) * 100}%` } : { left: `${(x / frame.w) * 100}%` }) }}
        >
          {text[lang]}
        </span>
      ))}
    </div>
  )
}

export function SignalPath({ lang, slug, className }: { lang: Lang; slug: string; className?: string }) {
  const drawing = drawings[slug]
  if (!drawing) return null
  return (
    <div aria-hidden="true" className={cn("signal-view on-night overflow-hidden rounded-4xl pt-4 pb-2 lg:pt-6 lg:pb-3", className)}>
      <Scene lang={lang} slug={slug} frame={WIDE} labels={drawing.wide} className="max-lg:hidden" />
      <Scene lang={lang} slug={slug} frame={NARROW} labels={drawing.narrow} className="mx-auto max-w-xl lg:hidden" />
    </div>
  )
}
