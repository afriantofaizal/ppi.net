import { serviceMetadata, ServicePage, serviceParams } from "@/components/pages/service"

export const dynamicParams = false
export const generateStaticParams = serviceParams

export async function generateMetadata({ params }: PageProps<"/layanan/[slug]">) {
  return serviceMetadata((await params).slug, "id")
}

export default async function Page({ params }: PageProps<"/layanan/[slug]">) {
  return <ServicePage slug={(await params).slug} lang="id" />
}
