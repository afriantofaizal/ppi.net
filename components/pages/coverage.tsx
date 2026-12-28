import type { Metadata } from "next"

import { Draft } from "@/components/draft"
import { FormHeader } from "@/components/form-header"
import { ServiceImage } from "@/components/service-card"
import { Text } from "@/components/text"
import { alternates, pagePath, type Lang } from "@/lib/i18n"
import { catalog } from "@/lib/services"
import { canMessage } from "@/lib/site"

const copy = {
  id: {
    tab: "Cakupan dan cek ketersediaan",
    description: "Cek apakah fiber optic, wireless, atau V-SAT tersedia di alamat Anda.",
    title: "Cek jalur internet di lokasi Anda",
    intro:
      "Ketersediaan bisa berbeda antar gedung, bahkan di jalan yang sama. Beri tahu kami alamatnya supaya bisa kami periksa satu per satu.",
    form: canMessage ? "Kirim lokasi Anda" : "Siapkan data lokasi Anda",
    draft: "daftar kota atau peta area yang sudah terjangkau fiber dan wireless.",
    reach: "Apa yang menentukan ketersediaan",
    /** Urutannya sama dengan tiga layanan koneksi: fiber optic, wireless, V-SAT. */
    texts: [
      "Tersedia kalau jalur kabel sudah melewati area Anda dan pengelola gedung mengizinkan kabel masuk.",
      "Tersedia kalau antena di gedung Anda bisa melihat pemancar tanpa terhalang bangunan atau pohon.",
      "Tidak memerlukan jaringan darat. Lokasi hanya perlu ruang terbuka ke arah satelit dan sumber listrik.",
    ],
  },
  en: {
    tab: "Coverage and availability",
    description: "Check whether fiber optic, wireless, or V-SAT is available at your address.",
    title: "Check the internet options at your location",
    intro:
      "Availability can differ from one building to the next, even on the same street. Give us the address so we can check each one.",
    form: canMessage ? "Send us your location" : "Prepare your location details",
    draft: "a list of cities or a map of the areas already reached by fiber and wireless.",
    reach: "What determines availability",
    texts: [
      "Available when a cable route already passes your area and the building management allows the cable in.",
      "Available when an antenna on your building can see the transmitter, with no buildings or trees in the way.",
      "Needs no land network. The site only needs an open view toward the satellite and a power supply.",
    ],
  },
} satisfies Record<Lang, unknown>

export const coverageMetadata = (lang: Lang): Metadata => ({
  title: copy[lang].tab,
  description: copy[lang].description,
  alternates: alternates((to) => pagePath("coverage", to), lang),
})

export function CoveragePage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <>
      <FormHeader
        lang={lang}
        title={c.title}
        intro={c.intro}
        formTitle={c.form}
        photo="foto-cakupan"
        phone
      >
        <Draft lang={lang}>{c.draft}</Draft>
      </FormHeader>
      <section className="site-container py-16 lg:py-24">
        <h2 className="heading max-w-3xl text-3xl leading-tight lg:text-5xl lg:leading-[1.1]">{c.reach}</h2>
        <dl className="mt-10 grid gap-4 lg:grid-cols-3">
          {catalog[lang].connections.map((service, i) => (
            <div
              key={service.slug}
              className="on-night relative isolate overflow-hidden rounded-3xl md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center"
            >
              <dt className="heading text-2xl">
                <ServiceImage service={service} className="fade-b aspect-[5/4]" />
                <span className="block px-6 md:max-lg:pb-6"><Text>{service.name}</Text></span>
              </dt>
              <dd className="mt-2 px-6 pb-8 text-muted-foreground md:max-lg:m-0">{c.texts[i]}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
