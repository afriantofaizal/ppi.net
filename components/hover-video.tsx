"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/**
 * Gambar kartu yang bergerak selama kursor di atas kartunya, atau selama link-nya difokus
 * dengan keyboard. Saat kursor pergi, videonya berhenti di tempat, jadi tidak ada lompatan.
 *
 * Videonya baru diunduh saat pertama kali dibutuhkan. Layar sentuh, gerak minimal, dan mode
 * hemat data tetap memakai gambar diamnya (`children`), yaitu potongan 5:4 dari `-kotak`.
 */
export function HoverVideo({ name, children }: { name: string; children: React.ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(false)
  /** Pernah aktif, jadi videonya sudah dipasang. */
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const card = boxRef.current!.closest("li")!
    const start = () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      if (connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      setMounted(true)
      setActive(true)
    }
    const stop = () => setActive(false)
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") start()
    }
    const focus = (event: FocusEvent) => {
      if ((event.target as Element).matches(":focus-visible")) start()
    }
    card.addEventListener("pointerenter", enter)
    card.addEventListener("pointerleave", stop)
    card.addEventListener("focusin", focus)
    card.addEventListener("focusout", stop)
    return () => {
      card.removeEventListener("pointerenter", enter)
      card.removeEventListener("pointerleave", stop)
      card.removeEventListener("focusin", focus)
      card.removeEventListener("focusout", stop)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active) video.play().catch(() => {})
    else video.pause()
  }, [active, mounted])

  return (
    <div ref={boxRef} className="image-settle relative size-full">
      {children}
      {mounted && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          className={cn(
            // Gambar diamnya terpotong 10% di atas dan bawah, jadi videonya digeser sejauh itu supaya tepat menimpanya.
            "absolute inset-x-0 w-full max-w-none object-cover transition-opacity duration-300 max-sm:-top-[12.5%] max-sm:h-[125%] sm:top-0 sm:aspect-square sm:-translate-y-[10%]",
            !ready && "opacity-0"
          )}
        >
          <source src={`/media/${name}-kotak.av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
          <source src={`/media/${name}-kotak.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  )
}
