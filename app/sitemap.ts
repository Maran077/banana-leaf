import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bananaleaf-highland-tritchie.example.com";
  const lastModified = new Date("2026-11-29");
  return [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/#dishes`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#reviews`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#visit`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/#faq`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
