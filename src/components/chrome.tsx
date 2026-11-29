"use client";
import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Star, Leaf, Clock, Navigation, CalendarCheck } from "lucide-react";
import { site } from "../data/site";

/* ---------- shared bits ---------- */

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(value) ? "fill-turmeric text-turmeric" : "fill-white/20 text-white/20"}
        />
      ))}
    </span>
  );
}

export function StarsDark({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= Math.round(value) ? "fill-turmeric text-[#9a6f0a]" : "fill-ink/10 text-ink/20"}
        />
      ))}
    </span>
  );
}

export function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    };
    const leave = () => { el.style.transform = "translate(0,0)"; };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    el.style.transition = "transform .25s ease-out";
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

export function Counter({ to, decimals = 0, duration = 1600, className = "" }: { to: number; decimals?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVal(to); return; }
    let raf = 0;
    const obs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(to * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref} className={className}>{val.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>;
}

export function useRevealRoot() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, []);
  return ref;
}

export function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] ${light ? "text-turmeric" : "text-leaf"}`}>
      <span className={`inline-block h-[2px] w-8 ${light ? "bg-turmeric" : "bg-leaf"}`} />
      {children}
    </p>
  );
}

/* ---------- preloader ---------- */

export function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.add("hero-ready");
      document.getElementById("hero")?.classList.add("hero-ready");
      setDone(true); setGone(true); return;
    }
    const t0 = setTimeout(() => {
      document.body.classList.add("hero-ready");
      document.getElementById("hero")?.classList.add("hero-ready");
    }, 900);
    const t1 = setTimeout(() => setDone(true), 1250);
    const t2 = setTimeout(() => setGone(true), 1850);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t0); };
  }, []);
  if (gone) return null;
  return (
    <div
      aria-hidden={!done ? true : undefined}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-pine transition-all duration-700 ${done ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}
    >
      <div className="leaf-vein absolute inset-0 opacity-60" />
      <div className="relative flex flex-col items-center gap-4 px-6 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-leaf ring-1 ring-turmeric/40">
          <Leaf className="h-8 w-8 text-turmeric" />
        </span>
        <p className="font-display text-4xl text-cream md:text-5xl">Banana Leaf</p>
        <p className="font-tamil text-lg text-turmeric">{site.nameTamil} · Trichy</p>
        <div className="mt-2 h-[3px] w-44 overflow-hidden rounded-full bg-white/15">
          <div className={`h-full rounded-full bg-turmeric ${done ? "w-full" : "w-2/3 animate-pulse"}`} style={{ transition: "width .6s ease" }} />
        </div>
      </div>
    </div>
  );
}

/* ---------- navbar ---------- */

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-pine/90 shadow-lg shadow-black/20 backdrop-blur-md" : "bg-gradient-to-b from-black/60 to-transparent"}`}>
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#hero" className="flex min-h-[44px] items-center gap-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-leaf ring-1 ring-turmeric/50">
            <Leaf className="h-5 w-5 text-turmeric" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] font-semibold text-cream">Banana Leaf</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-turmeric">Highland · Trichy</span>
          </span>
        </a>
        <div className="hidden items-center gap-6 text-[13px] font-bold text-cream/90 lg:flex">
          <a className="hover:text-turmeric" href="#about">About</a>
          <a className="hover:text-turmeric" href="#dishes">Dishes</a>
          <a className="hover:text-turmeric" href="#gallery">Gallery</a>
          <a className="hover:text-turmeric" href="#reviews">Reviews</a>
          <a className="hover:text-turmeric" href="#visit">Visit</a>
          <a className="hover:text-turmeric" href="#faq">FAQ</a>
        </div>
        <div className="flex items-center gap-2">
          <a href={site.phone.tel} className="hidden min-h-[44px] items-center gap-2 rounded-full border border-cream/25 px-4 text-[13px] font-extrabold text-cream hover:border-turmeric hover:text-turmeric sm:inline-flex">
            <Phone size={15} /> {site.phone.display}
          </a>
          <Magnetic>
            <a href={site.bookingLink} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-turmeric px-4 text-[13px] font-extrabold text-pine shadow-[0_8px_24px_-8px_rgba(227,168,28,.8)] hover:bg-turmericlight">
              <CalendarCheck size={15} /> Find a table
            </a>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}

/* ---------- sticky mobile bar (no WhatsApp — number is null) ---------- */

export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-pine/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3">
        <a href={site.phone.tel} className="flex min-h-[60px] flex-col items-center justify-center gap-1 text-cream">
          <Phone size={18} className="text-turmeric" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Call</span>
        </a>
        <a href={site.bookingLink} target="_blank" rel="noopener" className="flex min-h-[60px] flex-col items-center justify-center gap-1 border-x border-white/10 bg-turmeric text-pine">
          <CalendarCheck size={18} />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Book table</span>
        </a>
        <a href={site.mapsLink} target="_blank" rel="noopener" className="flex min-h-[60px] flex-col items-center justify-center gap-1 text-cream">
          <Navigation size={18} className="text-turmeric" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Directions</span>
        </a>
      </div>
    </div>
  );
}

export function StatusPill() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-2 pr-4 text-[12px] font-bold text-cream ring-1 ring-white/20 backdrop-blur">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute h-full w-full animate-ping rounded-full bg-green-400" style={{ animation: "pulseDot 1.6s infinite" }} />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
      </span>
      <Clock size={13} className="text-turmeric" /> {site.hours.statusWhenScraped} · at scrape time
    </span>
  );
}

export function AddressLine({ light = false }: { light?: boolean }) {
  return (
    <p className={`flex items-start gap-2 text-[14px] leading-relaxed ${light ? "text-cream/85" : "text-ink/75"}`}>
      <MapPin size={16} className="mt-0.5 shrink-0 text-chilli" />
      <span>{site.address.full} <span className="opacity-70">· {site.address.floorNote}</span></span>
    </p>
  );
}
