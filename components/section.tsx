import { cn } from "@/lib/utils"

/** Satu bagian halaman pada grid 12 kolom: judul di 4 kolom kiri, isi di 8 kolom kanan. */
export function Section({
  title,
  children,
  className,
}: {
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("site-container grid gap-x-10 gap-y-6 py-10 lg:grid-cols-12 lg:py-14", className)}>
      <h2 className="heading text-3xl leading-tight lg:col-span-4">{title}</h2>
      <div className="lg:col-span-8">{children}</div>
    </section>
  )
}
