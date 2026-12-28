import { AvailabilityForm } from "@/components/availability-form"
import { PhoneLine } from "@/components/contact-buttons"
import { Cover } from "@/components/cover"
import type { Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Pembuka halaman yang tujuan utamanya formulir. Formulirnya langsung terlihat di layar pertama. */
export function FormHeader({
  lang,
  title,
  intro,
  formTitle,
  photo,
  phone,
  children,
}: {
  lang: Lang
  title: string
  intro: string
  formTitle: string
  /** Nama foto di `public/media`, tampil di bawah teks. Tanpa ini latarnya pita cahaya. */
  photo?: string
  /** Tampilkan nomor telepon di bawah teks pembuka. */
  phone?: boolean
  children?: React.ReactNode
}) {
  return (
    <div className="on-night relative isolate overflow-hidden pt-16 lg:pt-19">
      {!photo && <Cover name="arus" still first className="absolute inset-0 -z-10 opacity-60" />}
      <div className={cn("site-container relative grid gap-x-10 gap-y-12 pt-10 pb-12 lg:grid-cols-12 lg:pt-12 lg:pb-20", photo && "xl:pb-28")}>
        <div className={cn("lg:col-span-6", photo && "max-lg:-mb-20")}>
          <h1 className="display text-4xl sm:text-5xl xl:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-muted-foreground lg:text-xl lg:leading-relaxed">{intro}</p>
          {phone && <PhoneLine lang={lang} className="mt-4" />}
          {children && <div className={cn("max-w-xl", phone ? "mt-6" : "mt-10")}>{children}</div>}
          {photo && (
            <Cover
              name={photo}
              square
              first
              className="relative -z-10 -mx-5 aspect-[8/5] max-lg:mask-[linear-gradient(to_top,transparent,black_18%)] [--cover-y:100%] md:-mx-10 lg:absolute lg:bottom-0 lg:left-0 lg:m-0 lg:aspect-square lg:w-[46%] xl:w-[41%]"
              fade="max-lg:fade-t lg:fade-x"
            />
          )}
        </div>
        <section className="form-card min-w-0 self-start rounded-4xl on-paper p-5 sm:p-9 lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <h2 className="heading mb-6 text-2xl leading-tight">{formTitle}</h2>
          <AvailabilityForm lang={lang} full />
        </section>
      </div>
    </div>
  )
}
