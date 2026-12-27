import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
import { PixelExtractionShimmer } from "@/components/ui/pixel-extraction-shimmer";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1e78c8] pt-32 pb-20 text-white sm:pt-40 sm:pb-24">
      {/* Full continuous hero sky image edge-to-edge — zero colored overlay or bottom blur veil */}
      <img
        src="/images/hero-sky.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        draggable={false}
      />

      {/* Seamless short white-to-sky fade (zero stepped blur layers) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20"
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.92) 10%, rgba(255,255,255,0.74) 24%, rgba(255,255,255,0.5) 42%, rgba(255,255,255,0.28) 60%, rgba(255,255,255,0.12) 78%, rgba(255,255,255,0.03) 90%, rgba(255,255,255,0) 100%)",
        }}
      />

      <div className="relative z-20 mx-auto max-w-[1280px] px-6 sm:px-10">
        {/* Standout centered CTA — transparent clean sky backdrop, zero blur box */}
        <div className="mx-auto flex max-w-[740px] flex-col items-center pb-16 text-center sm:pb-20">
          <h2
            className="text-balance text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.03] font-semibold tracking-[-0.045em] text-white drop-shadow-[0_6px_22px_rgba(6,31,66,0.34)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Bring your car by the bay.
          </h2>
          <p className="mt-4 text-[15.5px] font-medium text-white/92 tabular-nums drop-shadow-[0_2px_10px_rgba(6,31,66,0.28)]">
            Mon to Fri 08:00 to 18:00, Sat 09:00 to 14:00
          </p>
          <div className="mt-8">
            <LiquidMetalButton href="/booking" size="md">
              <span>Reserve a bay</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </LiquidMetalButton>
          </div>
        </div>

        {/* Clean frosted glass details bar with live pixelated extraction shimmer */}
        <div className="relative grid gap-10 overflow-hidden rounded-[28px] bg-white/92 p-9 text-[#0f172a] shadow-[0_28px_64px_-32px_rgba(6,31,66,0.38)] ring-1 ring-inset ring-white/80 backdrop-blur-2xl sm:grid-cols-2 sm:p-12 lg:grid-cols-[minmax(0,1.55fr)_repeat(3,minmax(0,1fr))]">
          <PixelExtractionShimmer />

          <div className="relative z-10 min-w-0 space-y-3.5">
            <div
              className="text-[17.5px] font-bold tracking-[-0.025em] text-[#0f172a]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Military Car Service
            </div>
            <p className="max-w-[30ch] text-[14.5px] leading-[1.6] text-[#334155]">
              Clear diagnostics, maintenance, and USAREUR tax-free billing in
              Kaiserslautern.
            </p>
            <div className="pt-1">
              <Link
                href="/booking"
                prefetch
                className="press-scale inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#2563eb] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                <span>Book a bay</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 min-w-0 space-y-3 text-[14.5px]">
            <div className="font-semibold text-[#0f172a]">Explore</div>
            <div className="flex flex-col gap-2.5 text-[#334155]">
              <Link href="/" className="transition-colors hover:text-[#1d4ed8]">Home</Link>
              <Link href="/services" className="transition-colors hover:text-[#1d4ed8]">Services</Link>
              <Link href="/booking" className="transition-colors hover:text-[#1d4ed8]">Booking</Link>
              <Link href="/contact" className="transition-colors hover:text-[#1d4ed8]">Contact</Link>
            </div>
          </div>

          <div className="relative z-10 min-w-0 space-y-3 text-[14.5px]">
            <div className="font-semibold text-[#0f172a]">Visit</div>
            <div className="space-y-2 text-[#334155]">
              <p>Industriestraße 24</p>
              <p>67655 Kaiserslautern</p>
              <p>Germany</p>
            </div>
          </div>

          <div className="relative z-10 min-w-0 space-y-3 text-[14.5px]">
            <div className="font-semibold text-[#0f172a]">Direct</div>
            <div className="space-y-2 text-[#334155]">
              <p className="font-medium text-[#0f172a] tabular-nums">+49 631 555 0192</p>
              <p>service@militarycarservice.de</p>
            </div>
          </div>
        </div>

        {/* Clean giant wordmark directly on pure sky — generous bottom space, zero tint/blur overlay */}
        <div className="flex flex-col items-center pt-16 text-center select-none sm:pt-20">
          <div
            className="text-[clamp(2.4rem,7.2vw,6.8rem)] leading-[0.95] font-bold tracking-[-0.048em] text-white/38"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Military Car Service
          </div>
          <div className="mt-8 text-[12.5px] font-medium text-white/80">
            © 2026 Military Car Service
          </div>
        </div>
      </div>
    </footer>
  );
}
