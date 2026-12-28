import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"

/**
 * Penanda link, pengganti garis bawah. Redup saat pasif, lalu bergeser dan menyala saat `group`-nya disentuh kursor,
 * difokus, atau ditekan. Warnanya mengikuti latar (`--arrow` dan `--arrow-active` di `app/globals.css`).
 * Gambarnya hanya mengisi sepertiga tengah kotak ikon, jadi margin negatif membuang ruang kosongnya.
 */
export function LinkArrow({ className }: { className?: string }) {
  return (
    <HugeiconsIcon
      icon={ArrowRight01Icon}
      strokeWidth={2}
      className={cn(
        "-mx-1.5 size-5 shrink-0 text-(color:--arrow) transition-[translate,color] duration-300 ease-out",
        "group-hover:translate-x-1 group-hover:text-(color:--arrow-active)",
        "group-active:translate-x-1 group-active:text-(color:--arrow-active)",
        "group-focus-visible:translate-x-1 group-focus-visible:text-(color:--arrow-active)",
        "group-has-focus-visible:translate-x-1 group-has-focus-visible:text-(color:--arrow-active)",
        className
      )}
      aria-hidden="true"
    />
  )
}
