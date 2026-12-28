"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"

import { cn } from "@/lib/utils"

const WIDE = "(min-width: 80rem)"
const CALM = "(prefers-reduced-motion: reduce)"

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", notify)
      return () => media.removeEventListener("change", notify)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}

/**
 * Gambar sampul yang bergerak. Gambar diam tampil lebih dulu, lalu videonya menyusul
 * saat bagian ini terlihat. Videonya tidak diunduh kalau pengunjung memilih gerak
 * minimal atau mode hemat data.
 *
 * Ada dua bingkai di `public/media`: `-lebar` untuk layar besar dengan ruang teks di
 * kiri, dan `-kotak` untuk layar yang lebih kecil. Dengan `square`, hanya `-kotak` yang dipakai.
 *
 * Dengan `whole`, yang dipakai satu bingkai `-penuh`: foto dan pita neon tanpa bagian gelap.
 * Gelap di sisi teks dan di belakang navbar datang dari CSS (`shade-side`, `shade-nav`).
 */
export function Cover({
  name,
  still = false,
  first = false,
  flip = false,
  square = false,
  whole = false,
  className,
  fade,
}: {
  name: string
  /** Hanya gambar diam, tanpa video. */
  still?: boolean
  /** Ada di layar pertama, jadi gambarnya diunduh lebih dulu. */
  first?: boolean
  /** Cermin bingkai lebar, supaya ruang teksnya di kanan. */
  flip?: boolean
  /** Pakai bingkai kotak di semua ukuran layar. */
  square?: boolean
  /** Pakai bingkai `-penuh`, dan gelapkan sisi teksnya lewat CSS. */
  whole?: boolean
  className?: string
  /** Peleburan tepi untuk gambarnya saja, di luar peleburan bingkainya. */
  fade?: string
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const wide = useMedia(WIDE) && !square
  const calm = useMedia(CALM)
  const [seen, setSeen] = useState(false)
  const [visible, setVisible] = useState(false)
  /** Berkas yang sudah berputar. Sebelum itu gambar diamnya yang terlihat. */
  const [playing, setPlaying] = useState<string | null>(null)

  const file = `/media/${name}-${whole ? "penuh" : wide ? "lebar" : "kotak"}`
  const animated = seen && !still && !calm

  useEffect(() => {
    if (still) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setSeen(true)
    })
    observer.observe(boxRef.current!)
    return () => observer.disconnect()
  }, [still])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // Browser bisa menolak memutar, misalnya saat mode hemat baterai. Gambar diamnya tetap ada.
    if (visible) video.play().catch(() => {})
    else video.pause()
  }, [visible, animated, file])

  const fit = cn(
    "absolute inset-0 size-full object-cover object-[var(--cover-x,50%)_var(--cover-y,50%)]",
    fade,
    !square && !whole && "xl:object-[100%_var(--cover-y-wide,45%)]",
    flip && "xl:-scale-x-100"
  )

  return (
    <div ref={boxRef} className={cn("overflow-hidden", className)}>
      <picture>
        {!square && !whole && <source media={WIDE} srcSet={`/media/${name}-lebar.webp`} />}
        <img
          src={`/media/${name}-${whole ? "penuh" : "kotak"}.webp`}
          alt=""
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : undefined}
          decoding="async"
          className={fit}
        />
      </picture>
      {animated && (
        <video
          key={file}
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(file)}
          className={cn(fit, "transition-opacity duration-500", playing !== file && "opacity-0")}
        >
          <source src={`${file}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
          <source src={`${file}.mp4`} type="video/mp4" />
        </video>
      )}
      {/* Hanya mulai 1024px: di bawah itu gambarnya ada di bawah teks dan navbar. */}
      {(whole || (first && !square)) && <div className={cn("absolute inset-0 hidden lg:block", whole ? "shade-side" : "shade-nav")} />}
    </div>
  )
}
