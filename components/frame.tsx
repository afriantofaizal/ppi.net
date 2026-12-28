import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import type { Lang } from "@/lib/i18n"

/** Navbar, isi halaman, dan footer dalam satu bahasa. */
export function Frame({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <>
      <a
        href="#konten"
        className="sr-only z-50 rounded-3xl bg-primary text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:px-5 focus:py-3"
      >
        {lang === "en" ? "Skip to content" : "Langsung ke isi"}
      </a>
      <SiteHeader lang={lang} />
      <main id="konten" tabIndex={-1} className="outline-none">{children}</main>
      <SiteFooter lang={lang} />
    </>
  )
}
