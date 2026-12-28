import { Document, documentMetadata } from "@/components/document"
import { Frame } from "@/components/frame"

export const metadata = documentMetadata("id")

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <Document lang="id">
      <Frame lang="id">{children}</Frame>
    </Document>
  )
}
