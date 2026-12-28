import type { Metadata } from "next"

import { Document, documentMetadata } from "@/components/document"
import { NotFoundPage } from "@/components/pages/not-found"
import { site } from "@/lib/site"

/** Judulnya angka saja, karena file ini dipakai untuk kedua bahasa. */
export const metadata: Metadata = { ...documentMetadata("id"), title: `404 | ${site.name}` }

/** Halaman 404. Berdiri sendiri karena tiap bahasa punya kerangka halamannya sendiri. */
export default function GlobalNotFound() {
  return (
    <Document lang="id">
      <NotFoundPage />
    </Document>
  )
}
