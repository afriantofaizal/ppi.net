import { Cover } from "@/components/cover"
import { Text } from "@/components/text"
import { cn } from "@/lib/utils"

/**
 * Pembuka halaman: sampul gelap memenuhi lebar layar, teks putih di ruang kosong sebelah kiri.
 * Di bawah 1024px gambarnya pindah ke bawah teks dan melebur ke latarnya.
 */
export function PageHeader({
  title,
  intro,
  cover,
  whole,
  coverClassName,
  still,
  children,
}: {
  title: string
  intro: string
  /** Nama berkas di `public/media`. */
  cover: string
  /** Sampul tanpa bagian gelap di gambarnya, lihat `Cover`. */
  whole?: boolean
  /** Letak foto dan kadar gelapnya, kalau berbeda dari bawaan. */
  coverClassName?: string
  /** Tanpa video. */
  still?: boolean
  children?: React.ReactNode
}) {
  return (
    <div className="on-night relative isolate overflow-hidden pt-16 lg:pt-19">
      <div className="site-container flex flex-col lg:min-h-128 lg:justify-center xl:min-h-[calc(min(40vw,62rem)-4.75rem)]">
        <div className="pt-10 pb-2 lg:max-w-1/2 lg:pt-8 lg:pb-16 lg:pr-8 xl:max-w-[55%]">
          <h1 className="display text-[2.25rem] sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]"><Text>{title}</Text></h1>
          <p className="mt-6 max-w-xl text-muted-foreground lg:text-xl lg:leading-relaxed"><Text>{intro}</Text></p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
      <Cover
        name={cover}
        whole={whole}
        still={still}
        first
        className={cn(
          "relative -z-10 aspect-square max-lg:fade-t sm:aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto",
          whole ? "[--cover-x:40%] [--cover-y:62%] lg:w-[62%] xl:-right-[6%] xl:w-[68%] xl:[--side:30%]" : "lg:w-[54%] lg:max-xl:fade-l xl:w-full",
          coverClassName
        )}
      />
    </div>
  )
}
