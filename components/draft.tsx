import type { Lang } from "@/lib/i18n"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Penanda data yang belum ada. Hanya muncul selama `site.draft` bernilai true,
 * jadi tidak ada angka karangan yang tampil ke pengunjung.
 */
export function Draft({ lang, children, className }: { lang: Lang; children: React.ReactNode; className?: string }) {
  if (!site.draft) return null
  return (
    <p
      className={cn(
        "rounded-3xl border-2 border-dashed border-(--draft) on-paper px-4 py-3 text-base leading-normal",
        className
      )}
    >
      <strong className="font-semibold">{lang === "en" ? "To be filled in:" : "Perlu diisi:"}</strong> {children}
    </p>
  )
}
