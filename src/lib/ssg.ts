/**
 * SSG RENDER — Next.js App Router equivalent, running on this workspace's
 * static Vite host.
 *
 * Next.js parity:
 *   export const dynamic = 'force-static'
 *   export const revalidate = false
 *   → fully static output, zero runtime fetching, all data baked at build time
 *     from `src/data/site.ts` (single source of truth).
 *
 * This workspace builds with `npm run build` → `dist/index.html` (static file
 * host, same guarantee as `next build` + `output: 'export'`). So this module
 * codifies the same contract:
 *  - no fetch / no backend / no database
 *  - no per-request rendering, no API routes
 *  - metadata + JSON-LD mirror the Next.js Metadata API (see index.html)
 *  - sitemap / robots / manifest are static files in /public
 */

import { site } from "../data/site";

// Mirrors `export const dynamic = 'force-static'` in app/page.tsx
export const dynamic = "force-static" as const;
// Mirrors `export const revalidate = false` — never revalidate, pure SSG
export const revalidate = false as const;

// Mirrors Next.js `generateMetadata()` in app/layout.tsx — single place
// where title / description / canonical are derived from sourced facts only.
export function generateMetadata() {
  return {
    title: {
      default: `${site.name} — Family Restaurant in ${site.address.area}, Trichy`,
      template: `%s | ${site.name}, Trichy`,
    },
    description:
      `${site.name} — family restaurant at ${site.address.full}. ` +
      `Non-veg meals & biryani guests mention most. ` +
      `Rated ${site.rating} from ${site.reviewCount.toLocaleString("en-IN")} Google reviews. ` +
      `${site.hours.statusWhenScraped}. Call ${site.phone.display}.`,
    keywords: [
      "restaurant",
      site.address.area,
      "Karur Bypass Road",
      "Trichy",
      "Tiruchirappalli",
      "biryani",
      "non-veg",
    ],
    canonical: "https://bananaleaf-highland-trichy.example.com/",
    robots: "index, follow",
  };
}

// Static params for section anchors — mirrors `generateStaticParams()`.
// Every anchor below is pre-rendered at build time; no client routing needed.
export function generateStaticParams() {
  return [
    { section: "about" },
    { section: "dishes" },
    { section: "menu" },
    { section: "gallery" },
    { section: "reviews" },
    { section: "visit" },
    { section: "faq" },
    { section: "contact" },
  ];
}
