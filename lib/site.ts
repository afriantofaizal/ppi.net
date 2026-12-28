import { pagePath, type Lang, type Page } from "@/lib/i18n"

/**
 * Data perusahaan yang dipakai di seluruh situs.
 * Nilai `null` berarti datanya belum ada. Isi di sini, lalu situs menyesuaikan.
 */
export const site = {
  /**
   * Selama `true`, situs menampilkan kotak "Perlu diisi" dan meminta Google
   * tidak mengindeks. Ubah ke `false` saat semua data sudah lengkap.
   */
  draft: true,

  name: "Panji Perkasa Indonesia",
  url: "https://ppi.net.id",

  phone: { label: "(+62) 21 54214837", href: "tel:+622154214837" },

  /** Format internasional tanpa tanda plus, contoh "6281234567890". */
  whatsapp: null as string | null,
  email: null as string | null,
  /** Contoh: { id: "Senin sampai Jumat, 08.00–17.00", en: "Monday to Friday, 8 am–5 pm" } */
  hours: null as Record<Lang, string> | null,

  /**
   * Bukti yang tampil di beranda dan halaman Tentang. Isi hanya yang resmi.
   * Contoh: { label: { id: "NIB", en: "Business ID (NIB)" }, value: "nomor NIB" }
   */
  credentials: [] as { label: Record<Lang, string>; value: string }[],
  /** Nama pelanggan yang sudah setuju ditampilkan. */
  clients: [] as string[],

  address: {
    street: "Ruko Gadget Blok A No. 62, Gading Serpong",
    district: "Curug Sangereng, Kec. Kelapa Dua",
    region: "Kab. Tangerang, Banten",
  },
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.street}, ${site.address.district}, ${site.address.region}`
)}`

/** Selama belum ada nomor WhatsApp, formulir hanya menyusun ringkasan untuk ditelepon. */
export const canMessage = Boolean(site.whatsapp)

/** Tombol menuju formulir. Tanpa WhatsApp formulirnya tidak mengirim apa pun, jadi tombolnya tidak menjanjikan pengecekan. */
export const checkLabel: Record<Lang, string> = canMessage
  ? { id: "Cek ketersediaan", en: "Check availability" }
  : { id: "Siapkan data lokasi", en: "Prepare location details" }

export function whatsappUrl(message: string) {
  if (!site.whatsapp) return null
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

const labels: [Page, Record<Lang, string>][] = [
  ["coverage", { id: "Cakupan", en: "Coverage" }],
  ["about", { id: "Tentang", en: "About" }],
  ["contact", { id: "Kontak", en: "Contact" }],
]

/** Menu selain layanan. */
export const nav = (lang: Lang) => labels.map(([page, label]) => ({ label: label[lang], href: pagePath(page, lang) }))
