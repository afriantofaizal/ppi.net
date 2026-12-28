import { serviceMetadata, ServicePage, serviceParams } from "@/components/pages/service"

export const dynamicParams = false
export const generateStaticParams = serviceParams

export async function generateMetadata({ params }: PageProps<"/en/services/[slug]">) {
  return serviceMetadata((await params).slug, "en")
}

export default async function Page({ params }: PageProps<"/en/services/[slug]">) {
  return <ServicePage slug={(await params).slug} lang="en" />
}
