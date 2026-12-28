import Image from "next/image"

import { HoverVideo } from "@/components/hover-video"
import { LinkArrow } from "@/components/link-arrow"
import { ServiceName } from "@/components/service-name"
import type { Service } from "@/lib/services"
import { cn } from "@/lib/utils"

/** Gambar cahaya satu layanan, tepinya melebur ke latar gelap kartunya. */
export function ServiceImage({ service, className }: { service: Service; className?: string }) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <Image
        src={`/media/${service.slug}-kartu.webp`}
        alt=""
        width={800}
        height={640}
        className="image-settle size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  )
}

/**
 * Kartu lokasi di beranda: gambar cahaya di atas latar gelap. Seluruh kartunya bisa diklik.
 * Saat kursor di atasnya, gambarnya menjadi video dan panahnya bergeser.
 * Di HP gambarnya di kiri supaya beberapa kartu muat dalam satu layar.
 */
export function ServiceCard({ service, title }: { service: Service; title?: string }) {
  return (
    <li
      className="on-night group relative isolate grid grid-cols-[42%_1fr] max-[20rem]:grid-cols-[22%_1fr] overflow-hidden rounded-3xl sm:flex sm:flex-col"
    >
      <div className="overflow-hidden max-sm:absolute max-sm:inset-y-0 max-sm:left-0 max-sm:w-[46%] max-sm:mask-[linear-gradient(to_left,transparent,black_30%)] sm:fade-b sm:aspect-[5/4] lg:aspect-[16/9]">
        <HoverVideo name={service.slug}>
          <Image src={`/media/${service.slug}-kartu.webp`} alt="" width={800} height={640} className="size-full object-cover lg:object-top" />
        </HoverVideo>
      </div>
      <div className="col-start-2 flex min-h-36 flex-col justify-center py-5 pr-4 pl-3 sm:min-h-0 sm:flex-1 sm:justify-start sm:px-5 lg:px-6 sm:pt-0 sm:pb-7">
        <h3 className="heading text-lg leading-snug sm:text-xl lg:text-2xl">{title}</h3>
        {/* Menempel di bawah kartu, supaya tetap sejajar kalau jumlah baris judulnya berbeda. */}
        <p className="mt-1.5 text-base font-semibold sm:mt-auto sm:pt-1.5 sm:text-lg">
          {/* Mengambang di kanan baris pertama, jadi nama mereknya bisa turun ke baris kedua selebar penuh. */}
          <LinkArrow className="float-right mt-0.5 -mr-1.5 ml-2 sm:-mr-2 sm:size-6" />
          <ServiceName service={service} link />
        </p>
      </div>
    </li>
  )
}
