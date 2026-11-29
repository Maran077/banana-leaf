"use client";
import { useEffect, useRef } from "react";
import { Phone, Navigation, CalendarCheck, Leaf, Drumstick, Flame, Users, BadgeCheck, ChevronRight, Info } from "lucide-react";
import { site, dishCards } from "../data/site";
import { Stars, Counter, Kicker, Magnetic, StatusPill, AddressLine } from "./chrome";

/* ================= HERO ================= */

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bgRef.current && y < window.innerHeight * 1.2) {
          bgRef.current.style.transform = `translateY(${y * 0.28}px) scale(${1 + y * 0.00012})`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="hero" aria-label="Banana Leaf Highland Restaurant — introduction" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-pine text-cream">
      {/* bg */}
      <div className="absolute inset-0">
        <div ref={bgRef} className="absolute -inset-y-[12%] inset-x-0 will-change-transform">
          <img src="/images/hero.jpg" alt="Traditional South Indian banana leaf meal with rice, mutton curry, fish and side dishes on a wooden table" className="warm-grade h-full w-full object-cover" fetchPriority="high" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-pine/80 via-pine/45 to-pine" />
        <div className="absolute inset-0 bg-gradient-to-r from-pine/85 via-pine/30 to-transparent" />
        <div className="leaf-vein absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-10 pt-32 sm:px-6 md:justify-center md:pb-24 md:pt-40">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <StatusPill />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-turmeric px-3 py-1.5 text-[12px] font-extrabold text-pine">
              <Stars value={site.rating} size={12} /> 3.9 · 3,207 Google reviews
            </span>
          </div>

          <p className="font-tamil mb-3 text-lg text-turmeric md:text-xl">{site.nameTamil} · {site.category}</p>

          <h1 className="display-hero">
            <span className="split-line"><span className="split-inner" style={{ transitionDelay: ".05s" }}>A banana-leaf</span></span>
            <span className="split-line"><span className="split-inner" style={{ transitionDelay: ".16s" }}>meal <em className="font-display italic text-turmeric">Trichy</em></span></span>
            <span className="split-line"><span className="split-inner" style={{ transitionDelay: ".27s" }}>calls <span className="text-stroke-cream">home.</span></span></span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-cream/85 md:text-lg">
            Family tables on <strong className="text-cream">Karur Bypass Road</strong> — non-veg meals &amp; biryani guests mention most.
            Valet parking on the main road. Come hungry, leave happy.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href={site.phone.tel} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-turmeric px-7 text-[15px] font-extrabold text-pine shadow-[0_16px_40px_-12px_rgba(227,168,28,.9)] hover:bg-turmericlight">
                <Phone size={17} /> Call {site.phone.display}
              </a>
            </Magnetic>
            <Magnetic>
              <a href={site.bookingLink} target="_blank" rel="noopener" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-cream px-7 text-[15px] font-extrabold text-pine hover:bg-white">
                <CalendarCheck size={17} /> Find a table
              </a>
            </Magnetic>
            <a href={site.mapsLink} target="_blank" rel="noopener" className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-cream/30 px-6 text-[15px] font-extrabold text-cream hover:border-turmeric hover:text-turmeric">
              <Navigation size={16} /> Directions
            </a>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
            {[
              { n: site.rating, d: 1, suffix: "★", label: "Google rating", icon: <Flame size={14} /> },
              { n: site.reviewCount, d: 0, suffix: "", label: "Google reviews", icon: <Users size={14} /> },
              { n: site.photoCountOnMaps, d: 0, suffix: "", label: "Guest photos", icon: <BadgeCheck size={14} /> },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/15 backdrop-blur-md md:p-4">
                <p className="flex items-center gap-1.5 font-display text-2xl font-semibold text-turmeric md:text-3xl">
                  <Counter to={s.n} decimals={s.d} />{s.suffix}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70">{s.icon}{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="relative border-t border-turmeric/25 bg-deepleaf/90 py-3 backdrop-blur">
        <div className="overflow-hidden">
          <div className="marquee-track gap-0" aria-label="What guests say">
            {[...site.reviewHighlights, ...site.reviewHighlights].map((h, i) => (
              <span key={i} className="flex shrink-0 items-center gap-3 px-6 text-[13px] font-semibold text-cream/90">
                <Leaf size={13} className="shrink-0 text-turmeric" /> “{h}”
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= ABOUT ================= */

export function About() {
  const total = Object.values(site.ratingBreakdown).reduce((a, b) => a + b, 0);
  return (
    <section id="about" aria-labelledby="about-h" className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="pointer-events-none absolute -right-24 top-10 select-none font-display text-[22vw] font-bold leading-none text-leaf/[0.05] md:text-[13rem]">இலை</div>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div className="reveal">
          <Kicker>Annamalai Nagar · Karur Bypass Rd</Kicker>
          <h2 id="about-h" className="display-section mt-3 text-deepleaf">
            Hearty, hygienic &amp; made for <em className="italic text-leaf">family tables.</em>
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/75 md:text-[17px]">
            Banana Leaf Highland Restaurant sits on the main road at <strong>{site.address.street}, {site.address.area}</strong> —
            {` ${site.address.floorNote} `} — serving the Trichy neighbourhood around Karur Bypass Road.
            Guests talk most about <strong>non-veg meals and biryani</strong>: “Food is very hygienic and tasty”,
            “service is above par”, with valet car parking on the main road.
          </p>
          <div className="mt-6 space-y-3">
            <AddressLine />
            <p className="flex items-center gap-2 text-[14px] font-semibold text-ink/75">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-leaf/10"><Drumstick size={14} className="text-leaf" /></span>
              Plus code: <code className="rounded bg-ink/5 px-1.5 py-0.5 text-[13px]">{site.address.plusCode}</code>
            </p>
            <p className="flex items-start gap-2 text-[13px] text-ink/60">
              <Info size={15} className="mt-0.5 shrink-0" />
              <span>Good to know — {site.accessibility[0]}. {site.hours.statusWhenScraped} at last Maps check. Day-wise hours weren&apos;t listed, so call ahead.</span>
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.phone.tel} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-leaf px-6 text-[14px] font-extrabold text-cream hover:bg-deepleaf">
              <Phone size={16} /> {site.phone.display}
            </a>
            <a href="#visit" className="inline-flex min-h-[48px] items-center gap-1 rounded-full border-2 border-leaf/20 px-6 text-[14px] font-extrabold text-leaf hover:border-leaf">
              Hours &amp; map <ChevronRight size={16} />
            </a>
          </div>
        </div>

        <div className="reveal grid gap-4 sm:grid-cols-2">
          <figure className="arch group relative overflow-hidden bg-leaf shadow-xl shadow-leaf/20">
            <img src="/images/interior.jpg" alt="Family dining hall with set tables, warm lights and ceiling fans" className="warm-grade aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-pine/85 px-3 py-2 text-[12px] font-bold text-cream backdrop-blur">Dining hall · family seating</figcaption>
          </figure>
          <div className="flex flex-col gap-4">
            <figure className="group relative overflow-hidden rounded-2xl bg-leaf shadow-xl shadow-leaf/20">
              <img src="/images/gallery-thali.jpg" alt="South Indian non-veg meals served on a banana leaf with rice, curries and buttermilk" className="warm-grade aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-pine/85 px-3 py-2 text-[12px] font-bold text-cream backdrop-blur">Non-veg meals guests mention</figcaption>
            </figure>
            <div className="leaf-pattern leaf-vein relative flex-1 overflow-hidden rounded-2xl p-5 text-cream">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-turmeric">Rating, honestly shown</p>
              <p className="mt-1 font-display text-4xl font-semibold">3.9 <span className="text-lg text-cream/70">/ 5</span></p>
              <div className="mt-3 space-y-1.5">
                {([5, 4, 3, 2, 1] as const).map((s) => (
                  <div key={s} className="flex items-center gap-2 text-[11px] font-bold">
                    <span className="w-3">{s}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full rounded-full bg-turmeric" style={{ width: `${(site.ratingBreakdown[s] / total) * 100}%` }} />
                    </div>
                    <span className="w-9 text-right text-cream/70">{site.ratingBreakdown[s].toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-cream/60">3,207 Google Maps reviews · 774 guest photos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= FULL MENU (fallback while site.menu is empty) ================= */

export function MenuCallout() {
  if (site.menu.length > 0) return null;
  return (
    <section id="menu" aria-labelledby="menu-h" className="border-y border-leaf/15 bg-cream py-14 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <div className="reveal max-w-2xl">
          <Kicker>Full menu · call for today&apos;s list</Kicker>
          <h2 id="menu-h" className="mt-2 font-display text-3xl font-semibold text-deepleaf md:text-4xl">No printed menu online — <em className="italic text-leaf">the phone is the menu.</em></h2>
          <p className="mt-3 text-[14px] leading-relaxed text-ink/65">Google Maps lists no menu items or prices for this branch. Call <a href={site.phone.tel} className="font-bold text-leaf underline">{site.phone.display}</a> and we&apos;ll talk you through biryani, meals, sukka, 65s and the sweet of the day.</p>
        </div>
        <div className="reveal flex flex-wrap gap-3">
          <a href={site.phone.tel} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-leaf px-7 font-extrabold text-cream hover:bg-deepleaf"><Phone size={17} /> Call for the menu</a>
          <a href={site.bookingLink} target="_blank" rel="noopener" className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-leaf/25 px-7 font-extrabold text-leaf hover:border-leaf"><CalendarCheck size={17} /> Book first, ask there</a>
        </div>
      </div>
    </section>
  );
}

/* ================= DISHES (horizontal scroll) ================= */

function DishFallback({ label }: { label: string }) {
  return (
    <div className="leaf-pattern leaf-vein absolute inset-0 grid place-items-center p-6 text-center">
      <div>
        <Leaf className="mx-auto h-10 w-10 text-turmeric/80" />
        <p className="mt-3 font-display text-xl italic text-cream">{label}</p>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-cream/60">Photo coming soon</p>
      </div>
    </div>
  );
}

export function Dishes() {
  const rowRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = rowRef.current, bar = barRef.current;
    if (!row || !bar) return;
    const on = () => {
      const max = row.scrollWidth - row.clientWidth;
      const p = max > 0 ? row.scrollLeft / max : 0;
      bar.style.transform = `scaleX(${Math.max(0.08, p)})`;
      bar.style.transformOrigin = "left";
    };
    on();
    row.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { row.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  const scrollBy = (dir: number) => rowRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section id="dishes" aria-labelledby="dishes-h" className="relative overflow-hidden bg-deepleaf py-20 text-cream md:py-28">
      <div className="leaf-vein absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Kicker light>Dishes guests mention · from Google reviews</Kicker>
            <h2 id="dishes-h" className="display-section mt-3">What Trichy orders <em className="italic text-turmeric">here.</em></h2>
            <p className="mt-4 text-[14px] leading-relaxed text-cream/70 md:text-[15px]">
              This is <strong className="text-cream">not a menu</strong> — these are dishes named in real guest reviews.
              Prices are only what reviewers typed. For today&apos;s menu &amp; prices, call <a className="font-bold text-turmeric underline" href={site.phone.tel}>{site.phone.display}</a>.
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scrollBy(-1)} aria-label="Scroll dishes left" className="grid h-12 w-12 place-items-center rounded-full border border-cream/25 text-xl hover:border-turmeric hover:text-turmeric">←</button>
            <button onClick={() => scrollBy(1)} aria-label="Scroll dishes right" className="grid h-12 w-12 place-items-center rounded-full bg-turmeric text-xl font-bold text-pine hover:bg-turmericlight">→</button>
          </div>
        </div>
      </div>

      <div className="relative mt-10">
        <div ref={rowRef} className="snap-row no-scrollbar flex gap-5 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {dishCards.map((d, i) => (
            <article key={d.name + i} className="group w-[270px] shrink-0 overflow-hidden rounded-2xl bg-cream text-ink shadow-xl md:w-[300px]">
              <div className="relative h-48 overflow-hidden bg-leaf">
                {d.image ? (
                  <img src={d.image} alt={d.alt} loading="lazy" className="warm-grade h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : <DishFallback label={d.name} />}
                <span className="absolute left-3 top-3 rounded-full bg-pine/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-turmeric backdrop-blur">{d.tag}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[19px] font-semibold leading-tight">{d.name}</h3>
                <p className="mt-1 text-[12px] font-extrabold text-chilli">{d.note}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/65">{d.detail}</p>
              </div>
            </article>
          ))}

          {/* call-for-menu card terminates the rail */}
          <article className="leaf-pattern leaf-vein flex w-[270px] shrink-0 flex-col justify-between rounded-2xl p-6 text-cream ring-1 ring-turmeric/30 md:w-[300px]">
            <div>
              <Phone className="h-8 w-8 text-turmeric" />
              <h3 className="mt-3 font-display text-2xl font-semibold">Full menu? Call us.</h3>
              <p className="mt-2 text-[13px] text-cream/75">No menu was listed on Maps. We&apos;ll read out today&apos;s biryani, meals &amp; sides on the phone.</p>
            </div>
            <a href={site.phone.tel} className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-turmeric font-extrabold text-pine hover:bg-turmericlight">{site.phone.display}</a>
          </article>
        </div>
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
          <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
            <div ref={barRef} className="h-full w-full rounded-full bg-turmeric" style={{ transform: "scaleX(.08)" }} />
          </div>
          <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cream/50">Swipe · {dishCards.length} guest-mentioned dishes</p>
        </div>
      </div>
    </section>
  );
}
