import { AvailabilityForm } from "@/components/availability-form"
import { PhoneLine } from "@/components/contact-buttons"
import { Cover } from "@/components/cover"
import { Text } from "@/components/text"
import type { Lang } from "@/lib/i18n"
import { getService } from "@/lib/services"
import { canMessage } from "@/lib/site"

const copy = {
  id: { call: "Siapkan data sebelum menelepon", need: "Ceritakan kebutuhan Anda", check: "Cek ketersediaan di lokasi Anda" },
  en: { call: "Get your details ready before you call", need: "Tell us what you need", check: "Check availability at your location" },
}

/** Penutup halaman: bidang gelap selebar layar dengan pita cahaya, berisi penjelasan dan formulir. Tujuan link `#cek`. */
export function RequestPanel({
  lang,
  title,
  service,
  children,
}: {
  lang: Lang
  title: string
  service?: string
  children: React.ReactNode
}) {
  return (
    <section id="cek" className="on-night relative isolate overflow-hidden">
      <Cover name="arus" still className="absolute inset-0 -z-10 opacity-35" />
      <div className="site-container grid gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="flex min-w-0 flex-col lg:col-span-6 xl:col-span-7">
          <h2 className="heading max-w-xl text-3xl leading-tight lg:text-5xl lg:leading-[1.1]"><Text>{title}</Text></h2>
          <div className="mt-8 max-w-lg">{children}</div>
          <PhoneLine lang={lang} className="mt-8" />
        </div>
        <div className="min-w-0 self-start rounded-4xl on-paper p-5 sm:p-9 lg:col-span-6 xl:col-span-5">
          <h3 className="heading mb-6 text-2xl leading-tight">
            {!canMessage
              ? copy[lang].call
              : service && getService(service, lang)?.request.need
                ? copy[lang].need
                : copy[lang].check}
          </h3>
          <AvailabilityForm lang={lang} service={service} />
        </div>
      </div>
    </section>
  )
}
