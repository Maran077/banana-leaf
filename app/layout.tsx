import type { Metadata } from "next";
import { Fraunces, Manrope, Noto_Sans_Tamil } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { restaurantSchema, faqSchema, breadcrumbSchema } from "../lib/schema";
import "./globals.css";

const BASE = "https://bananaleaf-highland-tritchie.example.com";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default:
      "Banana Leaf Highland Restaurant — Family Restaurant in Annamalai Nagar, Trichy | Biryani & Non-Veg Meals",
    template: "%s | Banana Leaf Highland Restaurant, Trichy",
  },
  description:
    "Banana Leaf Highland Restaurant — family restaurant at 2, Karur Bypass Rd, Annamalai Nagar, Trichy 620018. Non-veg meals & biryani guests mention most. Rated 3.9 from 3,207 Google reviews. Open · Closes 11 PM. Call 0431 422 0198.",
  keywords: [
    "restaurant",
    "Annamalai Nagar",
    "Karur Bypass Road",
    "Trichy",
    "Tiruchirappalli",
    "biryani",
    "non-veg",
    "family restaurant",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Banana Leaf Highland Restaurant",
    title: "Banana Leaf Highland Restaurant — Annamalai Nagar, Trichy",
    description:
      "Hearty South Indian family dining on Karur Bypass Rd. Biryani & non-veg meals guests love. 3.9 ★ · 3,207 Google reviews. Open · Closes 11 PM.",
    images: [{ url: "/images/hero.jpg", width: 2400, height: 1400 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Banana Leaf Highland Restaurant — Trichy",
    description:
      "Family restaurant · Annamalai Nagar, Karur Bypass Rd · 3.9 ★ (3,207 reviews) · Call 0431 422 0198",
    images: ["/images/hero.jpg"],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${tamil.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(BASE)) }}
        />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
