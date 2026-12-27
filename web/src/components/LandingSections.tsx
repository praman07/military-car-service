"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

type ServiceItem = {
  id: string;
  title: string;
  duration: string;
  price: string;
  summary: string;
  image: string;
  alt: string;
  href: string;
};

// Strictly verified baseline services already present in the codebase
const SERVICES: ServiceItem[] = [
  {
    id: "maintenance",
    title: "Maintenance",
    duration: "60 min",
    price: "€149",
    summary: "Synthetic oil exchange, OEM filter replacement, and a 42-point inspection.",
    image: "/images/service-oil.jpg",
    alt: "Technician pouring fresh synthetic motor oil during maintenance service",
    href: "/services",
  },
  {
    id: "brakes",
    title: "Brakes",
    duration: "90 min",
    price: "€289",
    summary: "Pads, rotors, caliper inspection, and DOT 4 brake fluid flush.",
    image: "/images/service-brake.jpg",
    alt: "Cross-drilled brake rotor and caliper inspection inside the bay",
    href: "/services",
  },
  {
    id: "diagnostics",
    title: "Diagnostics",
    duration: "45 min",
    price: "€95",
    summary: "Manufacturer-level ECU scan, live sensor check, and plain-English report.",
    image: "/images/service-diagnostics.jpg",
    alt: "Diagnostic tablet reading live vehicle telemetry beside leather interior",
    href: "/services",
  },
  {
    id: "vat",
    title: "VAT and fleet billing",
    duration: "Same day",
    price: "Tax-free",
    summary: "Itemized invoices prepared for USAREUR VAT paperwork and fleet managers.",
    image: "/images/workshop.jpg",
    alt: "Clean daylight service bay facility in Kaiserslautern",
    href: "/booking",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Book a bay",
    body: "Choose your service window online or call the front desk. Same-day intake is available when a bay is open.",
  },
  {
    step: "02",
    title: "Approve the written quote",
    body: "After inspection you receive parts, labor hours, and total cost in writing before work begins.",
  },
  {
    step: "03",
    title: "Drive out with clean records",
    body: "Every vehicle is road-tested before handover, with itemized documentation ready for VAT filing.",
  },
];

const WORK_GALLERY = [
  {
    title: "Porsche 911 chassis bay",
    caption: "Flush-lift inspection and factory torque check",
    image: "/images/work-porsche-bay.jpg",
    alt: "Silver Porsche 911 centered on a flush hydraulic lift",
  },
  {
    title: "Wheel and rotor calibration",
    caption: "Laser alignment mount and ceramic disc check",
    image: "/images/work-wheel-alignment.jpg",
    alt: "Forged dark alloy wheel and brake rotor with precision alignment mount",
  },
  {
    title: "ECU telemetry session",
    caption: "Live sensor trace before replacing any component",
    image: "/images/service-diagnostics.jpg",
    alt: "ECU diagnostic tablet displaying live blue telemetry waveforms",
  },
  {
    title: "BMW X5 full service",
    caption: "Oil exchange, fluid flush, and safety checklist",
    image: "/images/hero-x5.jpg",
    alt: "Dark olive BMW X5 parked outside the service workshop",
  },
  {
    title: "Brake hardware overhaul",
    caption: "Pads, rotors, and pressure bleed",
    image: "/images/service-brake.jpg",
    alt: "Close-up of clean automotive brake rotor assembly",
  },
  {
    title: "Kaiserslautern floor",
    caption: "Daylight service bays built for German marques",
    image: "/images/workshop.jpg",
    alt: "Bright modern automotive workshop interior",
  },
];

const MARQUES = ["Porsche", "BMW", "Mercedes-Benz", "Audi", "Volkswagen"];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * 1. Opening Statement + Single Scroll-Scaled Bay Photograph
 * Pure white surface flowing directly from the hero's 8-layer white dissolve.
 */
export function OpeningBay() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "center center"],
  });
  // Single restrained compositor transform (no blur, no opacity hiding)
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 12]);

  return (
    <section
      aria-label="Workshop overview"
      className="bg-[var(--color-paper)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:gap-12">
          <h2 className="max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[var(--color-ink)]">
            Clear diagnostics and honest repairs in plain English.
          </h2>
          <div className="max-w-[40ch] space-y-4">
            <p className="text-[16px] leading-[1.6] text-[var(--color-ink-muted)]">
              Independent automotive workshop in Kaiserslautern serving military
              and private drivers across German marques.
            </p>
            <Link
              href="/services"
              prefetch
              className="press-scale inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--color-brand)] hover:text-[var(--color-brand-hover)]"
            >
              <span>See all services</span>
              <ChevronRight className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div ref={wrapRef} className="mt-12 sm:mt-16">
          <motion.figure
            style={{ scale }}
            className="will-change-transform"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-lg)] img-outline sm:aspect-[21/9]">
              <motion.img
                style={{ y: imgY, scale: 1.06 }}
                src="/images/work-porsche-bay.jpg"
                alt="Silver Porsche 911 raised on a flush lift inside the Kaiserslautern workshop bay"
                className="h-full w-full object-cover object-center will-change-transform select-none"
                draggable={false}
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 pt-4 text-[14px] text-[var(--color-ink-muted)]">
              <span>Industriestraße 24, Kaiserslautern</span>
              <span className="tabular-nums">Mon–Fri 08:00–18:00, Sat 09:00–14:00</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

/**
 * 2. Interactive Services Showcase
 * Split editorial list (with keyboard arrow navigation) + synchronized photo panel.
 * One clear primary action per selection; zero card-in-card nesting or glitch gimmicks.
 */
export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SERVICES[activeIndex];

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % SERVICES.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + SERVICES.length) % SERVICES.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(SERVICES.length - 1);
    }
  };

  return (
    <section
      aria-label="Core services and baseline rates"
      className="bg-[var(--color-ground)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[52ch]">
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
            Core workshop services
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[var(--color-ink-muted)]">
            Baseline labor rates for routine care, diagnostics, and VAT paperwork.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* Interactive service list */}
          <div
            role="tablist"
            aria-label="Workshop services"
            onKeyDown={handleKeyDown}
            className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]"
          >
            {SERVICES.map((svc, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={svc.id}
                  id={`service-tab-${svc.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`service-panel-${svc.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  className={`press-scale relative flex w-full cursor-pointer items-center justify-between gap-6 px-4 py-6 text-start ${
                    selected
                      ? "bg-[var(--color-paper)]"
                      : "hover:bg-[var(--color-brand-soft)]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="service-active-bar"
                      transition={{ type: "spring", stiffness: 460, damping: 36 }}
                      className="absolute inset-y-0 start-0 w-[3px] bg-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <div
                      className={`text-[18px] font-semibold tracking-[-0.02em] ${
                        selected
                          ? "text-[var(--color-ink)]"
                          : "text-[var(--color-ink-muted)]"
                      }`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {svc.title}
                    </div>
                    <div className="mt-1 text-[14px] text-[var(--color-ink-muted)] tabular-nums">
                      {svc.duration}
                    </div>
                  </div>
                  <div
                    className={`shrink-0 text-[17px] font-semibold tabular-nums ${
                      selected
                        ? "text-[var(--color-brand)]"
                        : "text-[var(--color-ink)]"
                    }`}
                  >
                    {svc.price}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Synchronized media panel */}
          <div
            id={`service-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${current.id}`}
            className="min-w-0"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-surface)] img-outline">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.015 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="h-full w-full object-cover select-none"
                  draggable={false}
                />
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <p className="max-w-[46ch] text-[15.5px] leading-[1.6] text-[var(--color-ink-muted)]">
                {current.summary}
              </p>
              <Link
                href={current.href}
                prefetch
                className="press-scale inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-line-strong)] bg-[var(--color-paper)] px-5 text-[14px] font-medium text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
              >
                <span>Schedule service</span>
                <ArrowRight className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 3. How the Workshop Works
 * Legitimate sequential process (01 → 02 → 03), calm sticky left title, space-grouped rows.
 */
export function WorkshopProcess() {
  return (
    <section
      aria-label="How booking and repair work"
      className="bg-[var(--color-paper)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
            Three steps from drop-off to handover
          </h2>
          <p className="mt-4 max-w-[38ch] text-[16px] leading-[1.6] text-[var(--color-ink-muted)]">
            You approve the cost before work starts, so there are no surprise
            invoices at pickup.
          </p>
        </div>

        <ol className="divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
          {STEPS.map((item) => (
            <li
              key={item.step}
              className="grid grid-cols-[56px_minmax(0,1fr)] gap-6 py-9 first:pt-9 sm:grid-cols-[72px_minmax(0,1fr)] sm:py-10"
            >
              <span
                className="text-[15px] font-semibold text-[var(--color-brand)] tabular-nums"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.step}
              </span>
              <div className="min-w-0 space-y-2.5">
                <h3 className="text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="max-w-[54ch] text-[16px] leading-[1.6] text-[var(--color-ink-muted)]">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * 4. Selected Work — Native horizontal scroll-snap gallery
 * Replaces wheel-hijacking WebGL lock with accessible, interruptible native scrolling,
 * clear peeking edge cue, and crisp prev/next buttons.
 */
export function SelectedWorkRail() {
  const railRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const cardW = Math.min(el.clientWidth * 0.78, 500);
    el.scrollBy({ left: dir * (cardW + 24), behavior: "smooth" });
  };

  return (
    <section
      aria-label="Recent workshop work"
      className="bg-[var(--color-ground)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
              Inside the bays
            </h2>
            <p className="mt-2.5 text-[16px] text-[var(--color-ink-muted)]">
              Recent maintenance, brake, and diagnostic work from the shop floor.
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Scroll work left"
              className="press-scale inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-line-strong)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
            >
              <ArrowLeft className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Scroll work right"
              className="press-scale inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-line-strong)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
            >
              <ArrowRight className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable full-bleed track aligned to the 1280px leading edge with peeking next card */}
      <div
        ref={railRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:mt-12 sm:px-8 xl:ps-[max(2rem,calc((100%_-_1280px)_/_2_+_2rem))] xl:pe-12"
      >
        {WORK_GALLERY.map((item, idx) => (
          <figure
            key={item.title}
            className="w-[82vw] shrink-0 snap-start sm:w-[460px] lg:w-[496px]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface)] img-outline">
              <img
                src={item.image}
                alt={item.alt}
                loading={idx < 2 ? "eager" : "lazy"}
                className="h-full w-full object-cover select-none"
                draggable={false}
              />
            </div>
            <figcaption className="mt-4 space-y-1">
              <div
                className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.title}
              </div>
              <div className="text-[14px] text-[var(--color-ink-muted)]">
                {item.caption}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/**
 * 5. Marques Serviced & Grounded Booking Close
 */
export function WorkshopClose() {
  return (
    <section
      aria-label="Marques serviced and booking"
      className="bg-[var(--color-paper)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] space-y-14 px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-line)] pb-10 sm:flex-row sm:items-center">
          <h2 className="text-[15px] font-semibold text-[var(--color-ink)]">
            Marques serviced
          </h2>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px] font-medium text-[var(--color-ink-muted)]">
            {MARQUES.map((brand) => (
              <li key={brand}>{brand}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start justify-between gap-8 rounded-[var(--radius-lg)] bg-[var(--color-night)] px-8 py-12 text-[var(--color-ink-inverse)] sm:px-14 sm:py-16 md:flex-row md:items-center">
          <div className="min-w-0 space-y-2.5">
            <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.06] font-semibold tracking-[-0.035em]">
              Ready when your car is due.
            </h2>
            <p className="text-[15px] text-[var(--color-ink-inverse-muted)] tabular-nums">
              Call +49 631 555 0192 or reserve a bay online.
            </p>
          </div>
          <Link
            href="/booking"
            prefetch
            className="btn-shimmer inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-brand)] px-7 text-[15px] font-medium text-[var(--color-ink-inverse)] hover:bg-[var(--color-brand-hover)]"
          >
            <span>Book a service bay</span>
            <ArrowRight className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
