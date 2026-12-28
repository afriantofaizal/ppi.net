import type { Metadata } from "next"

import { Banner } from "@/components/banner"
import { ConnectionComparison } from "@/components/connection-comparison"
import { CheckButton, ConsultButton } from "@/components/contact-buttons"
import { Cover } from "@/components/cover"
import { Draft } from "@/components/draft"
import { Clients, Credentials } from "@/components/proof"
import { Faq } from "@/components/faq"
import { RequestPanel } from "@/components/request-panel"
import { Section } from "@/components/section"
import { ServiceCard } from "@/components/service-card"
import { ServiceName } from "@/components/service-name"
import { Text } from "@/components/text"
import { alternates, pagePath, type Lang } from "@/lib/i18n"
import { catalog } from "@/lib/services"
import { site } from "@/lib/site"

export const homeMetadata = (lang: Lang): Metadata => ({
  alternates: alternates((to) => pagePath("home", to), lang),
})

const copy = {
  id: {
    title: "Internet untuk kantor sampai lokasi terpencil",
    intro: "Fiber, wireless, dan V-SAT dari satu penyedia. Ceritakan lokasi dan kebutuhan Anda, kami bantu pilih jalurnya.",
    pick: "Pilih menurut lokasi",
    proof: "Izin dan pelanggan kami",
    proofDraft:
      "izin penyelenggaraan internet, NIB, dan nama pelanggan. Bagian ini tampil tepat di bawah pembuka, supaya calon pelanggan langsung melihat buktinya.",
    statement: "Karena punya ketiga jalurnya, saran kami bisa mengikuti kondisi lokasi Anda, bukan sebaliknya.",
    compare: "Bandingkan fiber, wireless, dan V-SAT",
    compareIntro:
      "Tidak ada satu jalur yang cocok untuk semua tempat. Ini perbedaan umumnya, dan kami bantu memastikan saat lokasi Anda dicek.",
    indoors: "Setelah tersambung, jaringan di dalam kantor juga perlu dirawat",
    process: "Dari alamat sampai tersambung",
    steps: [
      { title: "Sampaikan lokasi", text: "Cukup alamat atau nama daerah, ditambah gambaran jumlah pengguna." },
      { title: "Kami cek jalurnya", text: "Kami lihat apakah fiber, wireless, atau V-SAT tersedia di sana." },
      { title: "Survei dan penawaran", text: "Setelah lokasi dicek, Anda menerima pilihan paket dan biayanya." },
      { title: "Pemasangan", text: "Perangkat dipasang dan koneksi diuji sebelum diserahkan." },
    ],
  },
  en: {
    title: "Internet for offices and remote sites",
    intro: "Fiber, wireless, and V-SAT from one provider. Tell us your location and what you need, and we help you choose.",
    pick: "Choose by location",
    proof: "Our licenses and customers",
    proofDraft:
      "internet provider license, business ID (NIB), and customer names. This section sits right below the opening, so that potential customers see the proof straight away.",
    statement: "Because we have all three, our advice can follow your location, not the other way around.",
    compare: "Compare fiber, wireless, and V-SAT",
    compareIntro:
      "No single connection suits every place. These are the general differences, and we help you confirm them when we check your location.",
    indoors: "Once you are connected, the network inside the office needs care too",
    process: "From address to connected",
    steps: [
      { title: "Tell us the location", text: "An address or area name is enough, plus a rough number of users." },
      { title: "We check the options", text: "We see whether fiber, wireless, or V-SAT is available there." },
      { title: "Survey and quote", text: "Once the location is checked, you receive plan options and their cost." },
      { title: "Installation", text: "The equipment is installed and the connection is tested before handover." },
    ],
  },
} satisfies Record<Lang, unknown>

const hasProof = site.credentials.length > 0 || site.clients.length > 0

export function HomePage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const { addOns, connections, homeFaq } = catalog[lang]
  return (
    <>
      <section className="on-night relative isolate overflow-hidden pt-16 lg:pt-19 lg:pb-32">
        <div className="site-container flex flex-col lg:min-h-120 lg:justify-center xl:min-h-[calc(min(37vw,50rem)-4.75rem)]">
          <div className="pt-10 pb-2 lg:max-w-1/2 lg:pt-6 lg:pb-14 xl:max-w-[55%]">
            <h1 className="display text-[2.625rem] sm:text-6xl lg:text-[2.75rem] xl:text-[3.25rem]">
              {c.title}
            </h1>
            <p className="mt-6 max-w-lg text-muted-foreground lg:text-xl lg:leading-relaxed xl:max-w-md">
              <Text>{c.intro}</Text>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ConsultButton lang={lang} className="px-5" />
              <CheckButton lang={lang} variant="light" className="px-5" />
            </div>
          </div>
        </div>
        <Cover
          name="foto-beranda"
          whole
          first
          className="relative -z-10 aspect-square [--cover-x:14%] max-lg:fade-t sm:aspect-[3/2] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[62%] lg:[--cover-x:0%] xl:-right-[7%] xl:w-[69%]"
        />
      </section>

      {/* Tiga pilihan lokasi menumpang di tepi bawah sampul. */}
      <section className="site-container relative z-10 -mt-12 sm:-mt-20 lg:-mt-24">
        <h2 className="sr-only">{c.pick}</h2>
        <ul className="grid gap-3 rounded-[2.25rem] bg-background p-3 sm:grid-cols-3">
          {connections.map((service) => (
            <ServiceCard key={service.slug} service={service} title={service.place} />
          ))}
        </ul>
      </section>

      {hasProof && (
        <Section title={c.proof}>
          <div className="grid gap-10 md:auto-cols-fr md:grid-flow-col">
            <Credentials lang={lang} />
            <Clients />
          </div>
        </Section>
      )}
      {!hasProof && site.draft && (
        <div className="site-container pt-10">
          <Draft lang={lang}>{c.proofDraft}</Draft>
        </div>
      )}

      <section className="site-container pt-16 lg:pt-28">
        <p className="heading max-w-5xl text-[1.75rem] leading-snug lg:text-5xl lg:leading-[1.2]">
          {c.statement}
        </p>
      </section>

      <section className="site-container py-16 lg:py-28">
        <div className="mb-10 grid gap-x-10 gap-y-4 lg:mb-14 lg:grid-cols-12">
          <h2 className="heading text-3xl leading-tight lg:col-span-5"><Text>{c.compare}</Text></h2>
          <p className="max-w-2xl self-end text-muted-foreground lg:col-span-7 lg:text-xl lg:leading-relaxed">
            {c.compareIntro}
          </p>
        </div>
        <ConnectionComparison lang={lang} />
        <div className="mt-10 flex flex-wrap gap-3 lg:mt-12">
          <ConsultButton lang={lang} />
          <CheckButton lang={lang} className="border-foreground/40" />
        </div>
      </section>

      <section className="site-container pb-16 lg:pb-24">
        <h2 className="heading max-w-3xl text-3xl leading-tight lg:text-5xl lg:leading-[1.1]">
          {c.indoors}
        </h2>
        <div className="mt-10 flex flex-col gap-5">
          {addOns.map((service, i) => (
            <Banner key={service.slug} cover={`foto-${service.slug}`} flip={i % 2 === 1}>
              <h3 className="heading text-3xl leading-tight xl:text-4xl"><ServiceName service={service} link arrow="size-6 xl:size-7" /></h3>
              <p className="mt-4 max-w-md text-muted-foreground xl:text-xl xl:leading-relaxed">{service.intro}</p>
            </Banner>
          ))}
        </div>
      </section>

      <div className="pb-10 lg:pb-14">
        <Faq lang={lang} items={homeFaq} />
      </div>

      <RequestPanel lang={lang} title={c.process}>
        <ol>
          {c.steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[4rem_1fr] pb-7 last:pb-0">
              <span aria-hidden="true" className="heading flex size-12 items-center justify-center rounded-full border-2 border-pink text-xl tabular-nums">
                {i + 1}
              </span>
              <div className="pt-2">
                <h3 className="heading text-xl leading-snug">{step.title}</h3>
                <p className="mt-1 text-muted-foreground"><Text>{step.text}</Text></p>
              </div>
            </li>
          ))}
        </ol>
      </RequestPanel>
    </>
  )
}
