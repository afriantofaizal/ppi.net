import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, WhatsappIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { pagePath, type Lang } from "@/lib/i18n"
import { checkLabel, site, whatsappUrl } from "@/lib/site"
import { cn } from "@/lib/utils"

const copy = {
  id: {
    ask: (topic?: string) => `Halo ${site.name}, saya ingin berkonsultasi${topic ? ` tentang ${topic}` : ""}.`,
    whatsapp: "Konsultasi via WhatsApp",
    call: "Telepon",
    talk: "Lebih suka bicara langsung?",
  },
  en: {
    ask: (topic?: string) => `Hello ${site.name}, I would like some advice${topic ? ` about ${topic}` : ""}.`,
    whatsapp: "Ask us on WhatsApp",
    call: "Call",
    talk: "Prefer to talk to us?",
  },
}

/**
 * Tombol utama. Memakai WhatsApp kalau nomornya sudah diisi di lib/site.ts.
 * Sebelum itu tombolnya menelepon. Nomornya selalu tertulis, karena di komputer
 * link telepon sering tidak membuka apa pun dan pengunjung perlu menyalinnya.
 */
export function ConsultButton({
  lang,
  topic,
  variant = "action",
  className,
}: {
  lang: Lang
  topic?: string
  variant?: "action" | "light"
  className?: string
}) {
  const url = whatsappUrl(copy[lang].ask(topic))
  return (
    <Button asChild size="lg" variant={variant} className={cn(className, "max-[20rem]:px-3 max-[20rem]:[&_svg]:hidden")}>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} aria-hidden="true" />
          {copy[lang].whatsapp}
        </a>
      ) : (
        <a href={site.phone.href}>
          <HugeiconsIcon icon={Call02Icon} strokeWidth={2} aria-hidden="true" />
          <span>{copy[lang].call} <span className="min-[20rem]:whitespace-nowrap">{site.phone.label}</span></span>
        </a>
      )}
    </Button>
  )
}

/** Ajakan menelepon di sebelah formulir, untuk di atas latar gelap. */
export function PhoneLine({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 text-muted-foreground", className)}>
      {copy[lang].talk}
      <a
        href={site.phone.href}
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-white transition-colors hover:text-pink"
      >
        <HugeiconsIcon icon={Call02Icon} strokeWidth={2} className="size-5 shrink-0 text-pink" aria-hidden="true" />
        {copy[lang].call} {site.phone.label}
      </a>
    </p>
  )
}

/** Menuju formulir. Beri `href="#cek"` kalau formulirnya ada di halaman yang sama. */
export function CheckButton({
  lang,
  href = pagePath("coverage", lang),
  variant = "outline",
  className,
  children = checkLabel[lang],
}: {
  lang: Lang
  href?: string
  /** `light` untuk di atas sampul gelap. */
  variant?: "outline" | "light"
  className?: string
  children?: string
}) {
  return (
    <Button asChild size="lg" variant={variant} className={className}>
      <Link href={href}>{children}</Link>
    </Button>
  )
}
