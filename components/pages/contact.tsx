import type { Metadata } from "next"

import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon } from "@hugeicons/core-free-icons"

import { Draft } from "@/components/draft"
import { FormHeader } from "@/components/form-header"
import { LinkArrow } from "@/components/link-arrow"
import { alternates, pagePath, type Lang } from "@/lib/i18n"
import { canMessage, mapsUrl, site, whatsappUrl } from "@/lib/site"

const copy = {
  id: {
    tab: "Kontak",
    description: `Hubungi ${site.name} di ${site.phone.label} atau datang ke kantor kami di Gading Serpong, Tangerang.`,
    title: "Hubungi kami",
    intro: canMessage
      ? "Telepon untuk jawaban tercepat, atau isi lokasi dan kebutuhan Anda supaya kami bisa langsung mengecek."
      : "Telepon kami langsung, atau siapkan dulu data lokasinya supaya percakapannya lebih singkat.",
    form: canMessage ? "Kirim lokasi dan kebutuhan Anda" : "Siapkan data sebelum menelepon",
    greeting: `Halo ${site.name}, saya ingin bertanya.`,
    phone: "Telepon",
    message: "Kirim pesan ke",
    hours: "Jam kerja",
    office: "Kantor",
    maps: "Buka di Google Maps",
    missing: "Data yang belum ada",
    draft: "nomor WhatsApp, alamat email, dan jam kerja.",
  },
  en: {
    tab: "Contact",
    description: `Contact ${site.name} at ${site.phone.label} or visit our office in Gading Serpong, Tangerang.`,
    title: "Contact us",
    intro: canMessage
      ? "Call us for the fastest answer, or fill in your location and needs so we can start checking."
      : "Call us directly, or prepare your location details first to keep the call short.",
    form: canMessage ? "Send your location and needs" : "Get your details ready before you call",
    greeting: `Hello ${site.name}, I have a question.`,
    phone: "Phone",
    message: "Send a message to",
    hours: "Working hours",
    office: "Office",
    maps: "Open in Google Maps",
    missing: "Details still missing",
    draft: "WhatsApp number, email address, and working hours.",
  },
} satisfies Record<Lang, unknown>

export const contactMetadata = (lang: Lang): Metadata => ({
  title: copy[lang].tab,
  description: copy[lang].description,
  alternates: alternates((to) => pagePath("contact", to), lang),
})

const link = "group inline-flex min-h-11 items-center gap-2 transition-colors hover:text-pink"

export function ContactPage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const whatsapp = whatsappUrl(c.greeting)
  return (
    <FormHeader
        lang={lang}
        title={c.title}
        intro={c.intro}
        formTitle={c.form}
      >
        <dl className="flex flex-col gap-8">
          <div>
            <dt className="heading text-xl">{c.phone}</dt>
            <dd className="mt-2">
              <a href={site.phone.href} className={`heading text-3xl sm:text-4xl ${link}`}>
                <HugeiconsIcon icon={Call02Icon} strokeWidth={2} className="size-7 shrink-0 text-pink max-[24rem]:hidden sm:size-8" aria-hidden="true" />
                {site.phone.label}
              </a>
            </dd>
          </div>
          {whatsapp && (
            <div>
              <dt className="heading text-xl">WhatsApp</dt>
              <dd className="mt-2">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={link}>{c.message} +{site.whatsapp} <LinkArrow /></a>
              </dd>
            </div>
          )}
          {site.email && (
            <div>
              <dt className="heading text-xl">Email</dt>
              <dd className="mt-2"><a href={`mailto:${site.email}`} className={link}>{site.email} <LinkArrow /></a></dd>
            </div>
          )}
          {site.hours && (
            <div>
              <dt className="heading text-xl">{c.hours}</dt>
              <dd className="mt-2 text-muted-foreground">{site.hours[lang]}</dd>
            </div>
          )}
          <div>
            <dt className="heading text-xl">{c.office}</dt>
            <dd className="mt-2">
              <address className="text-muted-foreground not-italic">
                {site.address.street}
                <br />
                {site.address.district}
                <br />
                {site.address.region}
              </address>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`mt-1 font-semibold ${link}`}>
                {c.maps}
                <LinkArrow />
              </a>
            </dd>
          </div>
          {(!site.whatsapp || !site.email || !site.hours) && site.draft && (
            <div>
              <dt className="sr-only">{c.missing}</dt>
              <dd><Draft lang={lang}>{c.draft}</Draft></dd>
            </div>
          )}
        </dl>
    </FormHeader>
  )
}
