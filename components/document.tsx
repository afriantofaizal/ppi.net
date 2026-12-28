import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"

import type { Lang } from "@/lib/i18n"
import { site } from "@/lib/site"

import "@/app/globals.css"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
})

const copy = {
  id: {
    title: "internet untuk kantor, cabang, dan lokasi terpencil",
    description:
      "Fiber optic, wireless, dan V-SAT untuk kantor, cabang, dan lokasi terpencil. Beri tahu lokasi Anda, kami cek jalur yang tersedia.",
  },
  en: {
    title: "internet for offices, branches, and remote sites",
    description:
      "Fiber optic, wireless, and V-SAT for offices, branches, and remote sites. Tell us your location and we check which connections are available.",
  },
}

/** Judul, deskripsi, dan pratinjau link bawaan untuk satu bahasa. */
export function documentMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name}: ${copy[lang].title}`, template: `%s | ${site.name}` },
    description: copy[lang].description,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "en" ? "en_US" : "id_ID",
      alternateLocale: lang === "en" ? "id_ID" : "en_US",
    },
    robots: site.draft ? { index: false, follow: false } : undefined,
  }
}

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  telephone: "+62-21-54214837",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.district}`,
    addressRegion: site.address.region,
    addressCountry: "ID",
  },
}

/** Kerangka HTML yang dipakai kedua bahasa. Bahasanya ditulis di `<html lang>` untuk pembaca layar dan mesin pencari. */
export function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col text-lg leading-relaxed">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  )
}
