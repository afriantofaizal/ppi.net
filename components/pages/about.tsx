import type { Metadata } from "next"

import { Draft } from "@/components/draft"
import { PageHeader } from "@/components/page-header"
import { Clients, Credentials } from "@/components/proof"
import { RequestPanel } from "@/components/request-panel"
import { Section } from "@/components/section"
import { Text } from "@/components/text"
import { alternates, pagePath, type Lang } from "@/lib/i18n"
import { site } from "@/lib/site"

const copy = {
  id: {
    tab: "Tentang kami",
    title: "Koneksi bisnis dari kota sampai daerah terpencil",
    intro: `${site.name} adalah penyedia jasa telekomunikasi dan informasi yang berkantor di Gading Serpong, Tangerang.`,
    how: "Cara kami memilih jalur",
    howTexts: [
      "Kami menyediakan fiber optic, wireless, dan V-SAT. Karena punya ketiganya, saran kami bisa mengikuti kondisi lokasi Anda, bukan sebaliknya.",
      "Kantor di pusat kota biasanya paling cocok dengan fiber. Cabang di pinggiran sering lebih cepat tersambung lewat wireless. Lokasi tanpa jaringan darat bisa memakai satelit.",
    ],
    storyDraft: "cerita singkat perusahaan, tahun berdiri, dan foto tim atau pekerjaan lapangan.",
    legal: "Legalitas",
    legalText: "Dokumen perusahaan bisa kami kirim untuk keperluan pengadaan dan kerja sama.",
    legalDraft: "nama badan hukum lengkap, nomor NIB, dan izin penyelenggaraan internet.",
    clients: "Pelanggan",
    clientsDraft: "nama pelanggan yang sudah setuju ditampilkan.",
    request: "Ceritakan lokasi yang ingin Anda sambungkan",
    requestText:
      "Cukup alamat atau nama daerahnya. Kami cek jalur yang tersedia di sana, lalu kirim pilihan paket dan biayanya.",
  },
  en: {
    tab: "About us",
    title: "Business connections from the city to remote areas",
    intro: `${site.name} is a telecommunication and information service provider with its office in Gading Serpong, Tangerang.`,
    how: "How we choose a connection",
    howTexts: [
      "We provide fiber optic, wireless, and V-SAT. Because we have all three, our advice can follow your location, not the other way around.",
      "Offices in the city center are usually best served by fiber. Branches on the outskirts often get connected sooner with wireless. Sites with no land network can use satellite.",
    ],
    storyDraft: "a short company story, the year it was founded, and photos of the team or field work.",
    legal: "Legal documents",
    legalText: "We can send company documents for procurement and partnership purposes.",
    legalDraft: "full legal entity name, business ID number (NIB), and internet provider license.",
    clients: "Customers",
    clientsDraft: "names of customers who have agreed to be shown.",
    request: "Tell us about the location you want to connect",
    requestText:
      "An address or area name is enough. We check which connections are available there, then send you plan options and their cost.",
  },
} satisfies Record<Lang, unknown>

export const aboutMetadata = (lang: Lang): Metadata => ({
  title: copy[lang].tab,
  description: copy[lang].intro,
  alternates: alternates((to) => pagePath("about", to), lang),
})

export function AboutPage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <>
      <PageHeader
        title={c.title}
        intro={c.intro}
        cover="foto-tentang"
        whole
      />
      <Section title={c.how}>
        <div className="flex max-w-2xl flex-col gap-5 lg:text-xl lg:leading-relaxed">
          {c.howTexts.map((text) => (
            <p key={text}><Text>{text}</Text></p>
          ))}
        </div>
        <Draft lang={lang} className="mt-8">{c.storyDraft}</Draft>
      </Section>

      <Section title={c.legal}>
        <p className="mb-8 max-w-2xl text-muted-foreground">
          {c.legalText}
        </p>
        <Credentials lang={lang} />
        {!site.credentials.length && (
          <Draft lang={lang}>{c.legalDraft}</Draft>
        )}
      </Section>

      {(site.clients.length > 0 || site.draft) && (
        <Section title={c.clients}>
          <Clients />
          {!site.clients.length && <Draft lang={lang}>{c.clientsDraft}</Draft>}
        </Section>
      )}

      <div className="mt-10 lg:mt-16">
        <RequestPanel lang={lang} title={c.request}>
          <p className="text-muted-foreground">
            {c.requestText}
          </p>
        </RequestPanel>
      </div>
    </>
  )
}
