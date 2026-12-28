import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Hasil build berupa file statis di folder `out`, siap dipasang di hosting Apache.
  output: "export",
  // Membuat /kontak/index.html, sehingga setiap halaman bisa dibuka langsung.
  trailingSlash: true,
  // Dua bahasa berarti dua kerangka halaman, jadi halaman 404 ditulis di `app/global-not-found.tsx`.
  experimental: {
    globalNotFound: true,
  },
  images: {
    unoptimized: true,
  },
  // Pemroses Tailwind CSS. Tanpa ini gaya situs tidak terbentuk.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
