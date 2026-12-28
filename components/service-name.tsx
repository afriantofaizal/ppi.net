import Link from "next/link"

import { LinkArrow } from "@/components/link-arrow"
import { Text } from "@/components/text"
import type { Service } from "@/lib/services"
import { cn } from "@/lib/utils"

/**
 * Nama layanan dengan satu urutan di seluruh situs: istilah umum dulu, nama merek
 * di belakangnya dengan warna redup. Dengan `link`, seluruh kartu bisa diklik, jadi
 * kartunya harus `group relative`.
 */
export function ServiceName({
  service,
  link,
  arrow,
}: {
  service: Service
  link?: boolean
  /** Panah di belakang nama merek. Bisa diisi kelas untuk ukurannya. */
  arrow?: boolean | string
}) {
  const name = <Text>{service.name}</Text>
  const words = service.brand.split(" ")
  const last = words.pop()
  return (
    <>
      {link ? (
        <Link href={service.href} className="mr-1 after:absolute after:inset-0">
          {name}
        </Link>
      ) : (
        <span className="mr-1">{name}</span>
      )}{" "}
      <span className="inline-block font-normal text-muted-foreground">
        {arrow ? (
          <>
            {words.join(" ")}{" "}
            {/* Panahnya tidak boleh turun sendirian ke baris berikutnya. */}
            <span className="whitespace-nowrap">
              {last}
              <LinkArrow className={cn("ml-0.5 inline align-[-0.15em]", arrow)} />
            </span>
          </>
        ) : (
          service.brand
        )}
      </span>
    </>
  )
}
