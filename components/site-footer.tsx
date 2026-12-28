import Link from "next/link"

import { Logo } from "@/components/logo"
import type { Lang } from "@/lib/i18n"
import { catalog } from "@/lib/services"
import { nav, site } from "@/lib/site"

/** Merah muda utama terlalu terang untuk teks di latar ini (2,4:1), jadi hover-nya memakai nada yang lebih tua. */
const link = "inline-flex min-h-11 items-center transition-colors hover:text-pink-700 md:min-h-9"

const copy = { id: { services: "Layanan", company: "Perusahaan" }, en: { services: "Services", company: "Company" } }

export function SiteFooter({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <footer className="mt-auto bg-soft">
      <div className="site-container grid gap-10 py-14 md:grid-cols-3">
        <div className="flex flex-col gap-5">
          <Logo />
          <address className="max-w-sm leading-relaxed text-muted-foreground not-italic">
            {site.address.street}
            <br />
            {site.address.district}
            <br />
            {site.address.region}
          </address>
          <a href={site.phone.href} className={`${link} self-start font-semibold`}>
            {site.phone.label}
          </a>
        </div>
        <nav aria-label={c.services}>
          <h2 className="heading mb-3 text-lg">{c.services}</h2>
          <ul>
            {catalog[lang].services.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className={link}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={c.company}>
          <h2 className="heading mb-3 text-lg">{c.company}</h2>
          <ul>
            {nav(lang).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="site-container pb-8 text-[0.9375rem] text-muted-foreground">© {site.name}</p>
    </footer>
  )
}
