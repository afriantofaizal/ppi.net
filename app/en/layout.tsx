import { Document, documentMetadata } from "@/components/document"
import { Frame } from "@/components/frame"

export const metadata = documentMetadata("en")

export default function Layout({ children }: LayoutProps<"/en">) {
  return (
    <Document lang="en">
      <Frame lang="en">{children}</Frame>
    </Document>
  )
}
