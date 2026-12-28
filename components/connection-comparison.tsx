import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"

import { LinkArrow } from "@/components/link-arrow"
import { Text } from "@/components/text"
import type { Lang } from "@/lib/i18n"
import { catalog } from "@/lib/services"

const copy = {
  id: { caption: "Perbandingan fiber optic, wireless, dan V-SAT", more: "Baca lebih lanjut tentang" },
  en: { caption: "Fiber optic, wireless, and V-SAT compared", more: "Read more about" },
}

/**
 * Di layar lebar berupa tabel dengan kepala gelap. Di HP disusun per kriteria,
 * supaya ketiga jalur tetap berdekatan dan bisa dibandingkan.
 */
export function ConnectionComparison({ lang }: { lang: Lang }) {
  const { comparison, connections } = catalog[lang]
  return (
    <>
      <table className="hidden w-full table-fixed border-separate border-spacing-0 text-left md:table">
        <caption className="sr-only">{copy[lang].caption}</caption>
        <thead>
          <tr className="on-night">
            <td className="w-1/4 rounded-l-3xl" />
            {connections.map((service) => (
              <th key={service.slug} scope="col" className="p-5 last:rounded-r-3xl lg:px-6">
                <span className="flex flex-col items-start gap-2 xl:flex-row xl:items-center xl:gap-3">
                  <HugeiconsIcon icon={service.icon} strokeWidth={1.75} className="size-7 shrink-0 text-pink" aria-hidden="true" />
                  <Link href={service.href} className="heading group inline-flex items-center gap-2 text-xl lg:text-2xl">
                    <span><Text>{service.name}</Text></span>
                    <LinkArrow />
                  </Link>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr key={row.label} className="group/baris">
              <th scope="row" className="border-b p-5 pr-4 align-top font-semibold group-last/baris:border-0 lg:px-6">{row.label}</th>
              {row.values.map((value, i) => (
                <td key={connections[i].slug} className="border-b p-5 align-top group-last/baris:border-0 lg:px-6">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-col gap-10 md:hidden">
        {comparison.map((row) => (
          <section key={row.label}>
            <h3 className="heading pb-3 text-xl">{row.label}</h3>
            <dl className="overflow-hidden rounded-3xl border">
              {connections.map((service, i) => (
                <div key={service.slug} className="grid border-b min-[20rem]:grid-cols-[7.75rem_1fr] last:border-0">
                  <dt className="bg-soft p-3.5 leading-snug font-semibold whitespace-nowrap"><Text>{service.name}</Text></dt>
                  <dd className="p-3.5 leading-snug">{row.values[i]}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <p className="flex flex-wrap items-center gap-x-6 border-t pt-4">
          <span className="w-full">{copy[lang].more}</span>
          {connections.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group inline-flex min-h-11 items-center gap-1.5 font-semibold"
            >
              <span><Text>{service.name}</Text></span>
              <LinkArrow />
            </Link>
          ))}
        </p>
      </div>
    </>
  )
}
