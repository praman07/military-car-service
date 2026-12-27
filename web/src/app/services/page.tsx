"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CATEGORIES = ["All", "Maintenance", "Brakes", "Diagnostics", "Alignment", "Fleet"];

const SERVICES = [
  {
    id: "oil",
    category: "Maintenance",
    title: "Routine maintenance",
    desc: "Synthetic oil matched to factory viscosity, OEM filter set, fluid checks, and a stamped digital service record.",
    duration: "60 min",
    price: "Est. €149",
    image: "/images/service-oil.jpg",
    surface: "bg-[#f3f8ff]",
  },
  {
    id: "brake",
    category: "Brakes",
    title: "Brakes and calipers",
    desc: "Rotor and pad replacement, caliper guide cleaning, runout measurement, and fresh DOT 4+ hydraulic fluid bleed.",
    duration: "90 min",
    price: "Est. €289",
    image: "/images/service-brake.jpg",
    surface: "bg-white shadow-[0_14px_38px_-20px_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.04)]",
  },
  {
    id: "diagnostics",
    category: "Diagnostics",
    title: "ECU and fault diagnostics",
    desc: "Dealer-level ECU scanning, live sensor testing, battery audit, and a prioritized plain-English repair sheet.",
    duration: "45 min",
    price: "Est. €95",
    image: "/images/service-diagnostics.jpg",
    surface: "bg-white shadow-[0_14px_38px_-20px_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.04)]",
  },
  {
    id: "alignment",
    category: "Alignment",
    title: "Laser alignment and chassis",
    desc: "Precision four-wheel geometry calibration, suspension inspection, and steering-angle reset to factory spec.",
    duration: "60 min",
    price: "Written quote",
    image: "/images/work-wheel-alignment.jpg",
    surface: "bg-[#eef4fc]",
  },
  {
    id: "fleet",
    category: "Fleet",
    title: "Military and fleet servicing",
    desc: "Coordinated bay timing, complete documentation, and USAREUR VAT-form invoicing support at checkout.",
    duration: "By schedule",
    price: "Tax-free",
    image: "/images/work-porsche-bay.jpg",
    surface: "bg-[#f3f8ff]",
  },
];

export default function ServicesPage() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === active);

  return (
    <div className="bg-white">
      {/* Atmospheric sky-to-white page opener matching Home hero & footer */}
      <section className="relative overflow-hidden bg-[#1e78c8] pt-36 pb-20 sm:pt-44 sm:pb-24">
        <img
          src="/images/hero-sky.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
          draggable={false}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.22) 34%, rgba(255,255,255,0.82) 76%, #ffffff 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1
              className="max-w-[14ch] text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-[#0f172a]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Services and estimates
            </h1>
            <p className="max-w-[38ch] text-[15.5px] leading-[1.6] text-[#475569]">
              Indicative baseline prices are placeholders to confirm with the
              bay desk. Every job receives a written quote first.
            </p>
          </div>
        </div>
      </section>

      {/* Filter pills & rounded service bento */}
      <section className="mx-auto max-w-[1280px] px-6 pt-4 pb-24 sm:px-10 sm:pb-32">
        <div
          role="tablist"
          aria-label="Filter services"
          className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#f1f5f9] p-1.5"
        >
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(cat)}
                className="relative min-h-[38px] cursor-pointer rounded-full px-5 text-[13.5px] font-medium transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="services-page-filter"
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_4px_14px_-4px_rgba(0,0,0,0.14)]"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    isActive ? "text-[#0f172a]" : "text-[#525e70] hover:text-[#0f172a]"
                  }`}
                >
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 md:gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((s) => (
              <motion.article
                key={s.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col overflow-hidden rounded-[28px] p-5 sm:p-6 ${s.surface}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#0f172a]">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] select-none"
                    draggable={false}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between px-1 pt-6 pb-1">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h2
                        className="text-[22px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#0f172a]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {s.title}
                      </h2>
                      <span className="inline-flex shrink-0 items-center rounded-full bg-[#3b6bf6] px-3.5 py-1 text-[12.5px] font-semibold text-white tabular-nums">
                        {s.price}
                      </span>
                    </div>
                    <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.6] text-[#475569]">
                      {s.desc}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4 pt-2">
                    <span className="text-[13.5px] font-medium text-[#64748b] tabular-nums">
                      {s.duration}
                    </span>
                    <Link
                      href="/booking"
                      prefetch
                      className="press-scale inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0f172a] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#1e293b]"
                    >
                      <span>Book bay</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
