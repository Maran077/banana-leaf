// SSG ONLY — no "use client" at page level; only small animation
// components (Preloader, Navbar, Hero, Dishes, FAQ) are client components.
export const dynamic = "force-static";

import { Preloader, Navbar, StickyBar } from "../src/components/chrome";
import { Hero, About, Dishes, MenuCallout } from "../src/components/sectionsA";
import { Gallery, Reviews, HoursMap, Faq, Contact, Footer } from "../src/components/sectionsB";

export default function Page() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-turmeric focus:px-5 focus:py-3 focus:font-bold focus:text-pine"
      >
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
    </>
  );
}
