"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { translatePath, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const names: [Lang, string][] = [["en", "English"], ["id", "Bahasa Indonesia"]]

/** Tombol EN | ID di navbar. Membuka halaman yang sama dalam bahasa lain. */
export function LanguageSwitch({ lang, className }: { lang: Lang; className?: string }) {
  const pathname = usePathname()
  const item = "flex h-11 min-w-9 items-center justify-center rounded-xl text-base uppercase"
  return (
    <div role="group" aria-label={lang === "en" ? "Language" : "Bahasa"} className={cn("flex shrink-0 items-center", className)}>
      {names.map(([code, name], i) => (
        <span key={code} className="contents">
          {i > 0 && <span aria-hidden="true" className="h-4 w-px bg-current opacity-40" />}
          {code === lang ? (
            <span aria-current="true" className={cn(item, "font-semibold")}>
              {code}
              <span className="sr-only">, {name}</span>
            </span>
          ) : (
            // Tiap bahasa punya kerangka halaman sendiri, jadi halamannya selalu dimuat penuh.
            <Link
              href={translatePath(pathname, code)}
              hrefLang={code}
              lang={code}
              prefetch={false}
              className={cn(item, "text-current/85 transition-colors hover:text-current")}
            >
              {code}
              <span className="sr-only">, {name}</span>
            </Link>
          )}
        </span>
      ))}
    </div>
  )
}
