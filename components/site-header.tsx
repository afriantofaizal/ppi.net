"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { Menu01Icon } from "@hugeicons/core-free-icons"

import { ConsultButton } from "@/components/contact-buttons"
import { LanguageSwitch } from "@/components/language-switch"
import { Logo } from "@/components/logo"
import { ServiceName } from "@/components/service-name"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { pagePath, servicesPath, type Lang } from "@/lib/i18n"
import { catalog } from "@/lib/services"
import { nav, site } from "@/lib/site"
import { cn } from "@/lib/utils"

const copy = {
  id: { home: "beranda", menu: "Menu utama", services: "Layanan", open: "Buka menu", close: "Tutup menu", pages: "Daftar halaman situs" },
  en: { home: "home", menu: "Main menu", services: "Services", open: "Open menu", close: "Close menu", pages: "List of pages on this site" },
}

const linkStyle = cn(
  navigationMenuTriggerStyle(),
  "h-11 rounded-xl bg-transparent px-3.5 text-base font-normal aria-[current=page]:font-semibold"
)

/**
 * Letak navbar mengikuti gulir halaman:
 * - `top`: tanpa latar di atas sampul, ikut tergulung bersama halaman.
 * - `away`: sudah tergulung keluar layar.
 * - `floating`: bar putih yang turun saat halaman digulir ke atas.
 * - `hidden`: bar putihnya naik lagi saat halaman digulir ke bawah.
 */
type Bar = "top" | "away" | "floating" | "hidden"

/** Gulir sependek ini diabaikan, supaya navbar tidak berkedip saat jari bergeser sedikit. */
const JITTER = 6

function useBar() {
  const ref = useRef<HTMLElement>(null)
  const [bar, setBar] = useState<Bar>("top")

  useEffect(() => {
    let now: Bar = "top"
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const end = document.documentElement.scrollHeight - window.innerHeight
      // Safari bisa menggulir melewati ujung halaman, lalu memantul kembali.
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(end, 0))
      if (y <= 2) now = "top"
      else if (now === "top") now = y > ref.current!.offsetHeight ? "away" : "top"
      else if (y < last - JITTER) now = "floating"
      else if (y > last + JITTER && now === "floating") now = "hidden"
      if (Math.abs(y - last) > JITTER || now === "top") last = y
      setBar(now)
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    return () => {
      window.removeEventListener("scroll", schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return { ref, bar }
}

export function SiteHeader({ lang }: { lang: Lang }) {
  const { ref, bar } = useBar()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const c = copy[lang]
  const { groups } = catalog[lang]
  const links = nav(lang)
  const current = (href: string) => (pathname.startsWith(href.replace(/\/$/, "")) ? "page" : undefined)

  return (
    <header ref={ref} className="relative z-40 -mb-16 h-16 lg:-mb-19 lg:h-19">
      {/* Bar yang bersembunyi tetap turun kalau dicapai dengan keyboard atau menunya sedang terbuka. */}
      <div
        data-bar={bar}
        className={cn(
          "site-container pointer-events-none inset-x-0 top-0 flex h-16 items-center lg:h-19",
          bar === "top" ? "absolute" : "fixed has-focus-visible:translate-y-0 has-[[aria-expanded=true]]:translate-y-0",
          bar === "floating" && "translate-y-0.5 lg:translate-y-0",
          (bar === "away" || bar === "hidden") && "-translate-y-[150%]",
          bar !== "away" && "transition-transform duration-300 ease-out"
        )}
      >
        <div
          className={cn(
            "pointer-events-auto -mx-3 flex h-13 flex-1 items-center gap-2 rounded-2xl px-3 transition-[background-color,box-shadow,color] duration-300 md:-mx-5 md:px-5 lg:h-15",
            bar === "top" ? "on-cover" : "on-paper shadow-lg ring-1 shadow-night/15 ring-night/10"
          )}
        >
          <Link href={pagePath("home", lang)} aria-label={`${site.name}, ${c.home}`} className="mr-auto flex min-h-11 items-center rounded-xl">
            {/* Di HP namanya dua baris, supaya tombol bahasa muat di sebelahnya. */}
            <Logo nameClassName="max-sm:max-w-27" />
          </Link>

          <NavigationMenu viewport={false} className="hidden lg:flex" aria-label={c.menu}>
            <NavigationMenuList className="gap-1">
              {/* `static`: daftarnya rata dengan tepi kanan menu, bukan dengan tombolnya, supaya tidak keluar layar. */}
              <NavigationMenuItem className="static">
                <NavigationMenuTrigger className={cn(linkStyle, pathname.startsWith(servicesPath[lang]) && "font-semibold")}>
                  {c.services}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="right-3.5 left-auto on-paper p-2 group-data-[viewport=false]/navigation-menu:rounded-2xl">
                  <div className="flex w-104 flex-col gap-3">
                    {groups.map((group) => (
                      <div key={group.title}>
                        <p id={`menu-${group.items[0].slug}`} className="px-3 pt-2 pb-1 text-[0.9375rem] text-muted-foreground">
                          {group.title}
                        </p>
                        <ul aria-labelledby={`menu-${group.items[0].slug}`}>
                          {group.items.map((service) => (
                            <li key={service.slug}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={service.href}
                                  aria-current={current(service.href)}
                                  className="flex flex-row items-center gap-4 p-3 in-data-[slot=navigation-menu-content]:rounded-xl aria-[current=page]:bg-muted"
                                >
                                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-soft">
                                    <HugeiconsIcon icon={service.icon} strokeWidth={1.75} className="size-6 text-pink" aria-hidden="true" />
                                  </span>
                                  <span className="flex flex-col gap-0.5">
                                    <span className="text-base font-semibold"><ServiceName service={service} /></span>
                                    <span className="text-[0.9375rem] text-muted-foreground">{service.tagline}</span>
                                  </span>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {links.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink asChild className={linkStyle}>
                    <Link href={item.href} aria-current={current(item.href)}>
                      {item.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <LanguageSwitch lang={lang} className="lg:-mr-2 lg:ml-1" />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-mr-2.5 rounded-xl lg:hidden" aria-label={c.open}>
                <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} className="size-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent closeLabel={c.close} className="gap-0 overflow-y-auto p-5 pt-4 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
              <SheetTitle className="heading flex h-11 items-center text-lg">Menu</SheetTitle>
              <SheetDescription className="sr-only">{c.pages}</SheetDescription>
              <nav aria-label={c.menu} className="mt-4 flex flex-col">
                {groups.map((group) => (
                  <div key={group.title} className="mb-5">
                    <p id={`menu-hp-${group.items[0].slug}`} className="text-base text-muted-foreground">{group.title}</p>
                    <ul aria-labelledby={`menu-hp-${group.items[0].slug}`}>
                      {group.items.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={service.href}
                            onClick={() => setOpen(false)}
                            aria-current={current(service.href)}
                            className="-mx-3 flex items-center gap-4 rounded-xl px-3 py-2.5 aria-[current=page]:bg-muted"
                          >
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-soft">
                              <HugeiconsIcon icon={service.icon} strokeWidth={1.75} className="size-6 text-pink" aria-hidden="true" />
                            </span>
                            <span className="flex flex-col">
                              <span className="text-lg leading-snug font-semibold"><ServiceName service={service} /></span>
                              <span className="text-base leading-snug text-muted-foreground">{service.tagline}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <ul className="border-t pt-4">
                  {links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={current(item.href)}
                        className="flex min-h-12 items-center text-lg aria-[current=page]:font-semibold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <ConsultButton lang={lang} className="mt-6 w-full" />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
