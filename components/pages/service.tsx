import type { Metadata } from "next"

import { CheckButton, ConsultButton } from "@/components/contact-buttons"
import { Draft } from "@/components/draft"
import { Faq } from "@/components/faq"
import { PageHeader } from "@/components/page-header"
import { RequestPanel } from "@/components/request-panel"
import { Section } from "@/components/section"
import { ServiceName } from "@/components/service-name"
import { SignalPath } from "@/components/signal-path"
import { Text } from "@/components/text"
import { alternates, servicePath, type Lang } from "@/lib/i18n"
import { catalog, fullName, getService, slugs, type Service } from "@/lib/services"
import { cn } from "@/lib/utils"

const copy = {
  id: { fits: "Cocok untuk", prepare: "Yang perlu disiapkan", benefits: "Yang Anda dapatkan", others: "Layanan lain" },
  en: { fits: "Best suited to", prepare: "What to prepare", benefits: "What you get", others: "Other services" },
}

export const serviceParams = () => slugs.map((slug) => ({ slug }))

export function serviceMetadata(slug: string, lang: Lang): Metadata {
  const service = getService(slug, lang)!
  return {
    title: fullName(service),
    description: service.intro,
    alternates: alternates((to) => servicePath(slug, to), lang),
  }
}

/** Daftar manfaat. Dengan `lead`, tulisannya lebih besar untuk manfaat utama. */
function Benefits({ items, lead = false, className }: { items: Service["benefits"]; lead?: boolean; className?: string }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.title}>
          <dt className={cn("heading leading-snug", lead ? "text-2xl lg:text-3xl lg:leading-tight" : "text-xl")}>{item.title}</dt>
          <dd className={cn("mt-1.5 max-w-md", lead && "lg:mt-3 lg:text-xl lg:leading-relaxed")}>{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Letak foto sampul. Ruangannya terang, jadi gelap di belakang navbar (`--nav`) lebih kuat dari halaman lain. */
const photoCover: Record<string, string> = {
  smartconnect: "aspect-[5/4] [--cover-x:84%] [--nav:64%] lg:[--cover-x:93%] xl:right-0 xl:w-[62%] xl:[--side:34%]",
  securenet: "aspect-[5/4] [--cover-x:30%] [--nav:64%] lg:[--cover-x:43%] xl:-right-[2%] xl:w-[62%] xl:[--side:31%]",
}

export function ServicePage({ slug, lang }: { slug: string; lang: Lang }) {
  const c = copy[lang]
  const { addOns, services } = catalog[lang]
  const service = getService(slug, lang)!
  const others = services.filter((item) => item.slug !== slug)
  // Layanan dengan foto memakai foto yang sama dengan bannernya di beranda, supaya halamannya dikenali.
  const photo = addOns.includes(service)
  const rest = service.benefits.slice(2)

  return (
    <>
      <PageHeader
        title={service.title}
        intro={service.intro}
        cover={photo ? `foto-${service.slug}` : service.slug}
        whole={photo}
        coverClassName={photoCover[service.slug]}
      >
        <ConsultButton lang={lang} topic={fullName(service)} />
        <CheckButton lang={lang} href="#cek" variant="light">{service.request.button}</CheckButton>
      </PageHeader>

      {service.about && (
        <section className="site-container pt-16 lg:pt-24">
          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12">
            <h2 className="heading text-3xl leading-tight lg:col-span-4 lg:text-5xl lg:leading-[1.1]"><Text>{service.about.title}</Text></h2>
            <p className="text-xl leading-relaxed lg:col-span-8 lg:text-[1.75rem] lg:leading-[1.45]"><Text>{service.about.text}</Text></p>
          </div>
          <SignalPath lang={lang} slug={service.slug} className="mt-10 lg:mt-14" />
        </section>
      )}

      <section className="site-container grid gap-x-10 gap-y-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <h2 className="heading text-3xl leading-tight">{c.fits}</h2>
          <ul className="mt-6 flex flex-col gap-5 text-xl leading-snug font-semibold text-pretty lg:mt-8 lg:gap-6 lg:text-[1.75rem]">
            {service.fits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <h2 className="heading text-3xl leading-tight">{c.prepare}</h2>
          <ul className="mt-6 list-disc space-y-3 pl-6 marker:text-foreground lg:mt-8 lg:text-xl">
            {service.prepare.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-soft">
        <section className="site-container py-16 lg:py-24">
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <h2 className="heading text-3xl leading-tight lg:col-span-4 lg:text-5xl lg:leading-[1.1]">{c.benefits}</h2>
            <Benefits items={service.benefits.slice(0, 2)} lead className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8" />
          </div>
          {rest.length > 0 && <Benefits items={rest} className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-10" />}
          <Draft lang={lang} className="mt-10">{service.missing.join(", ")}.</Draft>
        </section>
      </div>

      <div className="pt-6 pb-10 lg:pt-10 lg:pb-14">
        <Faq lang={lang} items={service.faq} />

        <Section title={c.others}>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug} className="group relative">
                <p className="text-xl leading-snug font-semibold"><ServiceName service={item} link arrow /></p>
                <p className="mt-1 text-muted-foreground">{item.tagline}</p>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <RequestPanel lang={lang} title={service.request.title} service={service.slug}>
        <p className="text-muted-foreground"><Text>{service.request.text}</Text></p>
      </RequestPanel>
    </>
  )
}
