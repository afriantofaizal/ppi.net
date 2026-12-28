import type { Lang } from "@/lib/i18n"
import { site } from "@/lib/site"

/** Izin dan nomor resmi. Kosong selama `site.credentials` belum diisi. */
export function Credentials({ lang }: { lang: Lang }) {
  if (!site.credentials.length) return null
  return (
    <dl className="border-t">
      {site.credentials.map((item) => (
        <div key={item.value} className="flex flex-col gap-x-6 border-b py-4 sm:flex-row sm:justify-between">
          <dt className="font-semibold">{item.label[lang]}</dt>
          <dd className="text-muted-foreground tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Nama pelanggan. Kosong selama `site.clients` belum diisi. */
export function Clients() {
  if (!site.clients.length) return null
  return (
    <ul className="grid border-t sm:grid-cols-2 sm:gap-x-10">
      {site.clients.map((name) => (
        <li key={name} className="border-b py-4 font-semibold">{name}</li>
      ))}
    </ul>
  )
}
