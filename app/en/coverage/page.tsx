import { coverageMetadata, CoveragePage } from "@/components/pages/coverage"

export const metadata = coverageMetadata("en")

export default function Page() {
  return <CoveragePage lang="en" />
}
