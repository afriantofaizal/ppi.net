import type { MetadataRoute } from "next"

import { pagePath, servicePath, type Lang } from "@/lib/i18n"
import { slugs } from "@/lib/services"
import { site } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: ((lang: Lang) => string)[] = [
    (lang) => pagePath("home", lang),
    ...slugs.map((slug) => (lang: Lang) => servicePath(slug, lang)),
    ...(["coverage", "about", "contact"] as const).map((page) => (lang: Lang) => pagePath(page, lang)),
  ]
  return pages.flatMap((path) => {
    const languages = { id: `${site.url}${path("id")}`, en: `${site.url}${path("en")}` }
    return [languages.id, languages.en].map((url) => ({ url, alternates: { languages } }))
  })
}
