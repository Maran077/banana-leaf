"use client";
import { useState } from "react";
import {
  Phone,
  Navigation,
  CalendarCheck,
  Leaf,
  Mail,
  Clock,
  MapPin,
  Camera,
  ChevronDown,
  Quote,
  BadgeCheck,
  CircleAlert,
  ShoppingBag,
} from "lucide-react";
import { site, faqs } from "../data/site";
import { Kicker, StarsDark, Magnetic, Counter } from "./chrome";

/* ================= GALLERY ================= */

const gallery = [
  {
    src: "/images/gallery-thali.jpg",
    alt: "Non-veg banana leaf meals with rice, curries and buttermilk",
    label: "Banana-leaf meals",
    tall: false,
  },
  {
    src: "/images/interior.jpg",
    alt: "Warm family dining hall with set tables",
    label: "Dining hall",
    tall: true,
  },
  {
    src: "/images/dish-biryani.jpg",
    alt: "Mutton biryani in brass handi with fried onions and mint",
    label: "Biryani handi",
    tall: false,
  },
  {
    src: "/images/gallery-family.jpg",
    alt: "Family sharing biryani and curries at a round table",
    label: "Family tables",
    tall: false,
  },
  {
    src: "/images/dish-mutton-sukka.jpg",
    alt: "Mutton sukka dry roast with curry leaves",
    label: "Mutton sukka",
    tall: true,
  },
  {
    src: "/images/exterior.jpg",
    alt: "Restaurant building on Karur Bypass main road at dusk with valet parking",
    label: "Main-road entrance",
    tall: false,
  },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-h"
      className="bg-cream py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal max-w-2xl">
          <Kicker>
            Gallery · {site.photoCountOnMaps} guest photos on Maps
          </Kicker>
          <h2 id="gallery-h" className="display-section mt-3 text-deepleaf">
            Warm plates, <em className="italic text-leaf">warmer room.</em>
          </h2>
          <p className="mt-4 text-[14px] text-ink/65 md:text-[15px]">
            A taste of the hall, the leaf and the handi — shot for the house.
            Guests have shared {site.photoCountOnMaps} photos on Google Maps.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <figure
              key={g.src + i}
              className={`reveal group relative overflow-hidden bg-leaf ${i % 4 === 1 || i % 4 === 4 ? "arch-sm" : "rounded-2xl"} ${g.tall ? "row-span-2" : ""}`}
              style={{ transitionDelay: `${(i % 4) * 80}ms` }}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className={`warm-grade w-full object-cover transition-transform duration-700 group-hover:scale-105 ${g.tall ? "h-full min-h-[320px] md:min-h-[440px]" : "aspect-[4/3]"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine/70 via-transparent to-transparent opacity-80" />
              <figcaption className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-[12px] font-bold text-cream">
                <Camera size={13} className="text-turmeric" /> {g.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= REVIEWS ================= */

export function Reviews() {
  const total = Object.values(site.ratingBreakdown).reduce((a, b) => a + b, 0);
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-h"
      className="relative overflow-hidden bg-creamdarker py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl">
            <Kicker>Google Maps reviews · shown honestly</Kicker>
            <h2 id="reviews-h" className="display-section mt-3 text-deepleaf">
              3.9 from <Counter to={site.reviewCount} /> neighbours.
            </h2>
            <p className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-ink/60">
              <BadgeCheck size={15} className="text-leaf" /> Source:{" "}
              {site.reviewSource} · including the 1-star review, unedited
            </p>
          </div>
          <div className="leaf-pattern leaf-vein flex items-center gap-5 rounded-2xl p-5 pr-7 text-cream shadow-xl">
            <p className="font-display text-6xl font-semibold text-turmeric">
              <Counter to={site.rating} decimals={1} />
            </p>
            <div>
              <StarsDark value={site.rating} size={16} />
              <p className="mt-1 text-[12px] font-bold text-cream/80">
                {site.reviewCount.toLocaleString("en-IN")} reviews
              </p>
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener"
                className="mt-1 inline-block text-[12px] font-extrabold text-turmeric underline"
              >
                See all on Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* breakdown */}
        <div className="reveal mt-8 grid gap-2 rounded-2xl bg-cream p-5 ring-1 ring-ink/10 sm:grid-cols-5">
          {([5, 4, 3, 2, 1] as const).map((s) => (
            <div key={s} className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
              <p className="font-display text-2xl font-semibold">{s}★</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10">
                <div
                  className={`h-full rounded-full ${s >= 4 ? "bg-leaf" : s === 3 ? "bg-turmeric" : "bg-chilli"}`}
                  style={{
                    width: `${(site.ratingBreakdown[s] / total) * 100}%`,
                  }}
                />
              </div>
              <p className="mt-1.5 text-[12px] font-extrabold text-ink/70">
                {site.ratingBreakdown[s].toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>

        {/* review cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {site.reviews.map((r, i) => (
            <article
              key={r.name}
              className={`reveal flex flex-col rounded-2xl bg-pine p-6 text-cream shadow-xl ${r.rating === 1 ? "ring-2 ring-chilli/70" : "ring-1 ring-white/10"}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <Quote
                size={26}
                className={r.rating === 1 ? "text-chilli" : "text-turmeric"}
              />
              <div className="mt-3 flex items-center justify-between gap-3">
                <StarsDark value={r.rating} size={14} />
                <span className="text-[11px] font-bold uppercase tracking-wider text-cream/50">
                  {r.date}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold">
                {r.name}
              </h3>
              <p className="text-[11px] font-bold text-turmeric/90">
                {r.badge}
              </p>
              {r.photosOnReview && (
                <p className="mt-1 text-[11px] text-cream/50">
                  📷 {r.photosOnReview} on this review
                </p>
              )}
              <p className="mt-3 whitespace-pre-line text-[13.5px] leading-relaxed text-cream/85">
                {r.text}
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-cream/40">
                Source: Google Maps
              </p>
              <div
                className={`mt-4 rounded-xl p-4 text-[13px] leading-relaxed ${r.rating === 1 ? "bg-chilli/15 ring-1 ring-chilli/40" : "bg-white/[0.07] ring-1 ring-white/10"}`}
              >
                <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-turmeric">
                  <ShoppingBag size={12} /> Owner response ·{" "}
                  {r.ownerResponse.date}
                </p>
                <p className="mt-1.5 whitespace-pre-line text-cream/85">
                  {r.ownerResponse.text}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="reveal mt-5 flex items-start gap-2 text-[12px] text-ink/55">
          <CircleAlert size={14} className="mt-0.5 shrink-0" />
          Review texts are truncated with “…” exactly as Google Maps showed
          them. Full texts and the other 3,204 reviews live in the Maps app.
        </p>
      </div>
    </section>
  );
}

/* ================= HOURS & LOCATION ================= */

export function HoursMap() {
  const embed = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=16&output=embed`;
  return (
    <section
      id="visit"
      aria-labelledby="visit-h"
      className="bg-pine py-20 text-cream md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal max-w-2xl">
          <Kicker light>Hours &amp; location · Annamalai Nagar</Kicker>
          <h2 id="visit-h" className="display-section mt-3">
            Find us on the <em className="italic text-turmeric">main road.</em>
          </h2>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal overflow-hidden rounded-2xl bg-deepleaf ring-1 ring-white/10">
            <div className="flex items-center justify-between bg-turmeric px-5 py-3 text-pine">
              <p className="flex items-center gap-2 text-[13px] font-extrabold">
                <Clock size={15} /> {site.hours.statusWhenScraped}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                at scrape time
              </p>
            </div>
            <div className="space-y-4 p-6">
              <p className="flex items-start gap-2.5 text-[14px] leading-relaxed text-cream/90">
                <MapPin size={17} className="mt-0.5 shrink-0 text-turmeric" />
                <span>
                  <strong>{site.address.full}</strong>
                  <br />
                  <span className="text-cream/65">
                    {site.address.floorNote} · Plus code {site.address.plusCode}
                  </span>
                </span>
              </p>
              <div className="rounded-xl bg-white/[0.06] p-4 text-[13px] leading-relaxed text-cream/75 ring-1 ring-white/10">
                Weekly table was collapsed on Maps — per-day hours weren&apos;t
                in the source. The listing showed{" "}
                <strong className="text-cream">
                  “{site.hours.statusWhenScraped}”
                </strong>{" "}
                on 29 Nov 2026, 19:30 IST. Please call to confirm today.
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-turmeric text-[13px] font-extrabold text-pine hover:bg-turmericlight"
                >
                  <Navigation size={15} /> Directions
                </a>
                <a
                  href={site.phone.tel}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-cream/25 text-[13px] font-extrabold hover:border-turmeric hover:text-turmeric"
                >
                  <Phone size={15} /> Call
                </a>
                <a
                  href={site.bookingLink}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-cream/25 text-[13px] font-extrabold hover:border-turmeric hover:text-turmeric"
                >
                  <CalendarCheck size={15} /> Book
                </a>
              </div>
              <p className="text-[12px] text-cream/55">
                Valet car parking noted by a reviewer ·{" "}
                {site.accessibility[0].toLowerCase()} — call ahead for step-free
                help.
              </p>
            </div>
          </div>
          <div className="reveal relative min-h-[380px] overflow-hidden rounded-2xl ring-1 ring-white/15">
            <iframe
              title="Map — Banana Leaf Highland Restaurant, 2 Karur Bypass Rd, Annamalai Nagar, Trichy"
              src={embed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noopener"
              className="absolute bottom-4 left-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-pine px-5 text-[13px] font-extrabold text-cream shadow-xl hover:bg-deepleaf"
            >
              <MapPin size={15} className="text-turmeric" /> Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= FAQ ================= */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-h"
      className="bg-cream py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr]">
        {/* Left column */}
        <div className="reveal">
          <Kicker>FAQ · only sourced facts</Kicker>
          <h2 id="faq-h" className="display-section mt-3 text-deepleaf">
            Asked <em className="italic text-leaf">often.</em>
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-ink/65">
            Every answer comes from the Google Maps listing or its reviews —
            nothing invented. For anything else, call{" "}
            <a className="font-bold text-leaf underline" href={site.phone.tel}>
              {site.phone.display}
            </a>
            .
          </p>

          <div className="leaf-pattern leaf-vein mt-6 rounded-2xl p-6 text-cream">
            <p className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.18em] text-turmeric">
              <Mail size={14} /> Still curious?
            </p>
            <p className="mt-2 font-display text-2xl">
              Call the hall directly.
            </p>
            <a
              href={site.phone.tel}
              className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-turmeric px-6 text-[14px] font-extrabold text-pine hover:bg-turmericlight"
            >
              <Phone size={16} /> {site.phone.display}
            </a>
          </div>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              // Static wrapper: this className never changes, so the reveal observer's class is never wiped
              <div key={f.q} className="reveal">
                <div
                  className={`overflow-hidden rounded-2xl ring-1 transition-colors ${
                    isOpen
                      ? "bg-white ring-leaf/30 shadow-lg"
                      : "bg-white/60 ring-ink/10"
                  }`}
                >
                  <button
                    id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-[16px] font-semibold text-deepleaf md:text-[17px]">
                      {f.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform ${
                        isOpen ? "rotate-180 bg-leaf text-cream" : "bg-ink/5"
                      }`}
                    >
                      <ChevronDown size={17} />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[14px] leading-relaxed text-ink/70">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================= CONTACT + FOOTER ================= */

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-h"
      className="relative overflow-hidden bg-deepleaf py-20 text-cream md:py-28"
    >
      <div className="leaf-vein absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -left-10 bottom-0 select-none font-display text-[20vw] font-bold text-white/[0.04] md:text-[10rem]">
        வாழை
      </div>
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="reveal inline-flex items-center gap-2 rounded-full bg-turmeric/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-turmeric ring-1 ring-turmeric/30">
          <Leaf size={13} /> Family dinner tonight?
        </p>
        <h2
          id="contact-h"
          className="reveal display-section mx-auto mt-4 max-w-3xl"
        >
          Bring the family.{" "}
          <em className="italic text-turmeric">
            We&apos;ll keep the leaf ready.
          </em>
        </h2>
        <p className="reveal mx-auto mt-4 max-w-xl text-[15px] text-cream/70">
          Call for today&apos;s menu &amp; biryani, book on Swiggy Dineout, or
          just walk in off Karur Bypass Road.
        </p>
        <div className="reveal mt-8 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <a
              href={site.phone.tel}
              className="inline-flex min-h-[56px] items-center gap-2 rounded-full bg-turmeric px-8 text-[16px] font-extrabold text-pine shadow-[0_18px_50px_-12px_rgba(227,168,28,.9)] hover:bg-turmericlight"
            >
              <Phone size={18} /> {site.phone.display}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={site.bookingLink}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-[56px] items-center gap-2 rounded-full bg-cream px-8 text-[16px] font-extrabold text-pine hover:bg-white"
            >
              <CalendarCheck size={18} /> {site.bookingLabel}
            </a>
          </Magnetic>
        </div>
        <div className="reveal mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] font-semibold text-cream/70">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 hover:text-turmeric"
          >
            <Mail size={14} /> {site.email}
          </a>
          <a
            href={site.mapsLink}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 hover:text-turmeric"
          >
            <MapPin size={14} /> {site.address.area}, {site.address.city}{" "}
            {site.address.pincode}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      className="border-t border-white/10 bg-pine pb-28 pt-12 text-cream/70 md:pb-10"
      aria-label="Footer"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_.8fr_.8fr_.8fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf ring-1 ring-turmeric/40">
              <Leaf className="h-5 w-5 text-turmeric" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold text-cream">
                {site.name}
              </span>
              <span className="font-tamil block text-sm text-turmeric">
                {site.nameTamil}
              </span>
            </span>
          </p>
          <address className="mt-4 text-[13px] not-italic leading-relaxed">
            {site.address.full}
            <br />
            {site.address.floorNote}
            <br />
            <a
              href={site.phone.tel}
              className="font-bold text-cream hover:text-turmeric"
            >
              {site.phone.display}
            </a>{" "}
            ·{" "}
            <a href={`mailto:${site.email}`} className="hover:text-turmeric">
              {site.email}
            </a>
          </address>
          <p className="mt-2 text-[12px]">
            Rated {site.rating} · {site.reviewCount.toLocaleString("en-IN")}{" "}
            Google Maps reviews
          </p>
        </div>
        <nav aria-label="Explore">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-turmeric">
            Explore
          </p>
          <ul className="mt-3 space-y-2.5 text-[13px] font-semibold">
            <li>
              <a className="hover:text-turmeric" href="#about">
                About
              </a>
            </li>
            <li>
              <a className="hover:text-turmeric" href="#dishes">
                Dishes guests mention
              </a>
            </li>
            <li>
              <a className="hover:text-turmeric" href="#gallery">
                Gallery
              </a>
            </li>
            <li>
              <a className="hover:text-turmeric" href="#reviews">
                Reviews
              </a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Visit">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-turmeric">
            Visit
          </p>
          <ul className="mt-3 space-y-2.5 text-[13px] font-semibold">
            <li>
              <a className="hover:text-turmeric" href="#visit">
                Hours &amp; map
              </a>
            </li>
            <li>
              <a className="hover:text-turmeric" href="#faq">
                FAQ
              </a>
            </li>
            <li>
              <a className="hover:text-turmeric" href="#contact">
                Contact
              </a>
            </li>
            <li>
              <a
                className="hover:text-turmeric"
                href={site.mapsLink}
                target="_blank"
                rel="noopener"
              >
                Google Maps listing
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-turmeric">
            Good to know
          </p>
          <ul className="mt-3 space-y-2.5 text-[13px]">
            <li>{site.hours.statusWhenScraped} (at scrape time)</li>
            <li>{site.accessibility[0]}</li>
            <li>Plus code: {site.address.plusCode}</li>
            <li>
              <a
                href={site.bookingLink}
                target="_blank"
                rel="noopener"
                className="font-bold text-cream underline hover:text-turmeric"
              >
                Find a table on Swiggy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 pt-6 text-[12px] sm:px-6">
        <p>
          © 2026 {site.name}, {site.address.area}, {site.address.city}. All
          facts from Google Maps.
        </p>
        <p className="flex gap-4">
          <a href="#hero" className="hover:text-turmeric">
            Back to top ↑
          </a>
        </p>
      </div>
    </footer>
  );
}
