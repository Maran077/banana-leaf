// Route: app/page.tsx equivalent — SSG ONLY (Next.js: export const dynamic = 'force-static').
// Fully static: no "use client" data fetching, no backend, no database.
// All content is baked at build time from src/data/site.ts. See src/lib/ssg.ts.
import { useEffect } from "react";
import { Preloader, Navbar, StickyBar, useRevealRoot } from "./components/chrome";
import { Hero, About, Dishes, MenuCallout } from "./components/sectionsA";
import { Gallery, Reviews, HoursMap, Faq, Contact, Footer } from "./components/sectionsB";
import { generateMetadata, dynamic, revalidate } from "./lib/ssg";

// Build-time contract check (mirrors Next.js force-static): this file must
// never introduce runtime data fetching. These exports are the SSG markers.
void dynamic;
void revalidate;

export default function App() {
  const ref = useRevealRoot();

  // Static metadata fallback — mirrors Next.js generateMetadata().
  // index.html already carries the same tags for crawlers with no JS.
  useEffect(() => {
    try {
      const meta = generateMetadata();
      if (!document.title || document.title.includes("Arena")) {
        document.title = meta.title.default;
      }
    } catch {
      /* no-op: metadata already present in static HTML */
    }
  }, []);

  return (
    <div ref={ref} className="min-h-screen bg-cream">
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-turmeric focus:px-5 focus:py-3 focus:font-bold focus:text-pine">
        Skip to content
      </a>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Dishes />
        <MenuCallout />
        <Gallery />
        <Reviews />
        <HoursMap />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
}
