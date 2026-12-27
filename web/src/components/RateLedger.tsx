"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type RateRow = {
  service: string;
  time: string;
  price: string;
  href: string;
};

const RATES: RateRow[] = [
  {
    service: "Factory Oil & Filter Service",
    time: "60 min",
    price: "€149",
    href: "/booking",
  },
  {
    service: "Brake Pads, Rotors & DOT 4",
    time: "90 min",
    price: "€289",
    href: "/booking",
  },
  {
    service: "ECU Scan & Fault Trace",
    time: "45 min",
    price: "€95",
    href: "/booking",
  },
  {
    service: "Laser Wheel Alignment",
    time: "60 min",
    price: "€119",
    href: "/booking",
  },
  {
    service: "USAREUR Inspection Prep",
    time: "90 min",
    price: "€165",
    href: "/booking",
  },
];

export function RateLedger() {
  return (
    <section
      aria-label="Workshop baseline rates"
      className="relative bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#0b223d]">
            Clear Baseline Rates
          </h2>
          <Link
            href="/services"
            prefetch
            className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
          >
            <span>Full service sheet</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {RATES.map((row) => (
            <Link
              key={row.service}
              href={row.href}
              prefetch
              className="group grid grid-cols-[1fr_auto] items-center gap-4 px-2 py-6 transition-colors duration-200 hover:bg-[#f4f8ff] sm:grid-cols-[1fr_140px_110px_36px] sm:px-4 sm:py-7"
            >
              <span className="text-[16.5px] font-medium tracking-[-0.015em] text-[#0b223d] transition-transform duration-200 group-hover:translate-x-1 sm:text-[18px]">
                {row.service}
              </span>
              <span className="hidden text-right text-[14px] tabular-nums text-[#64748b] sm:block">
                {row.time}
              </span>
              <span className="text-right text-[16px] font-semibold tabular-nums text-[#0b223d] sm:text-[17px]">
                {row.price}
              </span>
              <ArrowUpRight
                className="hidden size-4 justify-self-end text-[#64748b] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563eb] sm:block"
                strokeWidth={1.8}
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Seamless dissolve into #f4f4f6 where LiveAuraBg + ArcGallery opens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#f4f4f6]"
      />
    </section>
  );
}
