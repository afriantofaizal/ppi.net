"use client"

import { useEffect, useSyncExternalStore } from "react"
import Link from "next/link"

import { ConsultButton } from "@/components/contact-buttons"
import { Frame } from "@/components/frame"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { langOf, pagePath, type Lang } from "@/lib/i18n"

const copy = {
  id: {
    title: "Halaman ini tidak ditemukan",
    intro: "Alamatnya mungkin sudah berubah sejak situs kami diperbarui. Mulai lagi dari beranda, atau hubungi kami langsung.",
    home: "Ke beranda",
  },
  en: {
    title: "This page could not be found",
    intro: "The address may have changed since our site was updated. Start again from the home page, or contact us directly.",
    home: "Go to the home page",
  },
} satisfies Record<Lang, unknown>

const subscribe = () => () => {}

/** Hosting hanya punya satu file 404 untuk seluruh situs, jadi bahasanya dibaca dari alamat yang dibuka. */
export function NotFoundPage() {
  const lang = useSyncExternalStore(subscribe, () => langOf(window.location.pathname), () => "id" as const)
  const c = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <Frame lang={lang}>
      <PageHeader title={c.title} intro={c.intro} cover="arus">
        <Button asChild size="lg" variant="action">
          <Link href={pagePath("home", lang)}>{c.home}</Link>
        </Button>
        <ConsultButton lang={lang} variant="light" />
      </PageHeader>
    </Frame>
  )
}
