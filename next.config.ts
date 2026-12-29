import type { NextConfig } from "next";

/** Ugyanaz a feloldás, mint a src/lib/site.ts-ben: a canonical fejléc abszolút URL-t vár. */
const productionSiteUrl = "https://hornyakrichard.dev";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL ? productionSiteUrl : "http://localhost:3000");

/** A korábbi cím: kiküldött önéletrajzokban szerepel, ezért útvonalastul átirányít. */
const legacyHost = "hornyak-richard-cv.vercel.app";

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
  // A régi címre érkező kérések végleges (308) átirányítást kapnak az új domain azonos oldalára.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: legacyHost }],
        destination: `${productionSiteUrl}/:path*`,
        permanent: true,
      },
      // A projektoldalak közös útvonalának nincs saját oldala: a főoldal projektrésze a listájuk.
      { source: "/projektek", destination: "/#projektek", permanent: false },
      { source: "/en/projects", destination: "/en#projects", permanent: false },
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
