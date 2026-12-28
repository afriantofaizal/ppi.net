import type { IconSvgElement } from "@hugeicons/react"
import {
  CableIcon,
  InternetAntenna01Icon,
  Router01Icon,
  SatelliteDishIcon,
  SecurityWifiIcon,
} from "@hugeicons/core-free-icons"
import { servicePath, type Lang } from "@/lib/i18n"
import { en } from "@/lib/services.en"
import { id } from "@/lib/services.id"

/** Layanan dalam urutan tampil. Tiga yang pertama membawa internet ke lokasi, sisanya bekerja di dalamnya. */
const icons = {
  "fiber-optic": CableIcon,
  wireless: InternetAntenna01Icon,
  "v-sat": SatelliteDishIcon,
  smartconnect: Router01Icon,
  securenet: SecurityWifiIcon,
} satisfies Record<string, IconSvgElement>

type Slug = keyof typeof icons
export const slugs = Object.keys(icons) as Slug[]

type ServiceText = {
  /** Istilah umum. Selalu disebut lebih dulu, lihat `ServiceName`. */
  name: string
  /** Nama merek. */
  brand: string
  /** Lokasi yang paling cocok. Tampil di bawah gambar pada beranda. */
  place?: string
  tagline: string
  title: string
  intro: string
  /** Penjelasan singkat teknologinya. */
  about?: { title: string; text: string }
  fits: string[]
  benefits: { title: string; text: string }[]
  prepare: string[]
  faq: { q: string; a: string }[]
  /** Ajakan dan formulir di bagian bawah halaman layanan. */
  request: {
    /** Tulisan tombol yang menuju formulir. */
    button: string
    title: string
    text: string
    /**
     * Hanya untuk layanan yang tidak ditentukan oleh lokasi. Formulirnya menanyakan
     * kebutuhan ini, dan alamat menjadi tidak wajib.
     */
    need?: { topic: string; label: string; placeholder: string }
  }
  /** Data yang belum tersedia. */
  missing: string[]
}

export type Service = ServiceText & {
  /** Dipakai juga sebagai nama berkas gambar dan video di `public/media`. */
  slug: string
  icon: IconSvgElement
  /** Alamat halamannya dalam bahasa ini. */
  href: string
}

/** Yang perlu ditulis untuk tiap bahasa: `services.id.ts` dan `services.en.ts`. */
export type Content = {
  services: Record<Slug, ServiceText>
  /** Judul kelompok di menu: yang membawa internet ke lokasi, lalu yang bekerja di dalamnya. */
  groups: [string, string]
  /** Perbandingan umum antar teknologi, bukan spesifikasi paket. */
  comparison: { label: string; values: [string, string, string] }[]
}

function build(lang: Lang, content: Content) {
  const text = content.services
  const services: Service[] = slugs.map((slug) => ({
    ...text[slug],
    slug,
    icon: icons[slug],
    href: servicePath(slug, lang),
  }))
  const connections = services.slice(0, 3)
  const addOns = services.slice(3)
  return {
    services,
    connections,
    addOns,
    groups: [
      { title: content.groups[0], items: connections },
      { title: content.groups[1], items: addOns },
    ],
    /** Pertanyaan di beranda, diambil dari halaman layanan. Pilih yang tetap jelas tanpa judul halamannya. */
    homeFaq: [text["fiber-optic"].faq[0], text["v-sat"].faq[0], text.smartconnect.faq[0], text["fiber-optic"].faq[1]],
    comparison: content.comparison,
  }
}

export const catalog = { id: build("id", id), en: build("en", en) } satisfies Record<Lang, unknown>

/** Nama lengkap untuk judul tab dan isi pesan. */
export const fullName = (service: Service) => `${service.name} ${service.brand}`

export function getService(slug: string, lang: Lang) {
  return catalog[lang].services.find((service) => service.slug === slug)
}
