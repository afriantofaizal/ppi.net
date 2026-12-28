import { Cover } from "@/components/cover"
import { cn } from "@/lib/utils"

/** Banner foto selebar halaman. Dengan `flip`, gambarnya di kiri dan teksnya di kanan. */
export function Banner({
  cover,
  flip = false,
  children,
}: {
  cover: string
  flip?: boolean
  children: React.ReactNode
}) {
  return (
    <article className="on-night group relative isolate overflow-hidden rounded-4xl">
      <div className={cn("flex flex-col justify-center lg:min-h-100 xl:min-h-[34rem]", flip && "lg:items-end")}>
        <div className="p-6 pb-0 sm:p-10 sm:pb-0 lg:w-1/2 lg:p-12 xl:w-[48%] xl:p-16">{children}</div>
      </div>
      <Cover
        name={cover}
        flip={flip}
        className={cn(
          "relative -z-10 aspect-[5/4] [--cover-y:100%] max-lg:fade-t sm:aspect-[4/3] lg:absolute lg:inset-y-0 lg:aspect-auto lg:w-1/2 xl:inset-x-0 xl:w-full",
          flip ? "lg:left-0 lg:max-xl:-scale-x-100 lg:max-xl:fade-l" : "lg:right-0 lg:max-xl:fade-l"
        )}
      />
    </article>
  )
}
