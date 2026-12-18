import type { NextConfig } from "next";

/** Ugyanaz a feloldás, mint a src/lib/site.ts-ben: a canonical fejléc abszolút URL-t vár. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // A PDF-önéletrajzok kanonikus párja az azonos nyelvű HTML-oldal, így a keresők nem
  // versenyeztetik a kettőt, és a jelek az oldalra gyűlnek.
  async headers() {
    return [
      {
        source: "/Hornyak_Richard_CV_Technical_Business_Analyst.pdf",
        headers: [{ key: "Link", value: `<${siteUrl}/>; rel="canonical"` }],
      },
      {
        source: "/Hornyak_Richard_CV_Technical_Business_Analyst_EN.pdf",
        headers: [{ key: "Link", value: `<${siteUrl}/en>; rel="canonical"` }],
      },
    ];
  },
  // Két gyökér-layout (magyar és angol) mellett a 404-oldal közös, layouttól független.
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
