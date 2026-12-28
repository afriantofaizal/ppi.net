import type { Metadata } from "next"

/** Bahasa situs. Indonesia ada di alamat utama, Inggris di bawah `/en/`. */
export type Lang = "id" | "en"

/** Alamat tiap halaman dalam dua bahasa. Tombol EN | ID memakai pasangan ini untuk berpindah. */
const pages = {
  home: { id: "/", en: "/en/" },
  coverage: { id: "/cakupan/", en: "/en/coverage/" },
  about: { id: "/tentang/", en: "/en/about/" },
  contact: { id: "/kontak/", en: "/en/contact/" },
} satisfies Record<string, Record<Lang, string>>

export type Page = keyof typeof pages

/** Folder halaman layanan. Nama layanannya sendiri sama di kedua bahasa. */
export const servicesPath: Record<Lang, string> = { id: "/layanan/", en: "/en/services/" }

export const pagePath = (page: Page, lang: Lang) => pages[page][lang]
export const servicePath = (slug: string, lang: Lang) => `${servicesPath[lang]}${slug}/`

export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "id")

/** Halaman yang sama dalam bahasa lain. Alamat yang tidak dikenal menuju beranda. */
export function translatePath(pathname: string, to: Lang) {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`
  const from = langOf(path)
  if (path.startsWith(servicesPath[from])) return path.replace(servicesPath[from], servicesPath[to])
  return (Object.values(pages).find((page) => page[from] === path) ?? pages.home)[to]
}

/** Alamat resmi halaman ini, beserta pasangannya dalam bahasa lain untuk mesin pencari. */
export function alternates(path: (lang: Lang) => string, lang: Lang): Metadata["alternates"] {
  return { canonical: path(lang), languages: { id: path("id"), en: path("en"), "x-default": path("id") } }
}
