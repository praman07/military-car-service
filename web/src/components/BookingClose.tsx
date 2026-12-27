"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

export function BookingClose() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const card = el.querySelector("[data-cta-card]");
      if (!card) return;
      gsap.fromTo(
        card,
        { scale: 0.92, borderRadius: "40px" },
        {
          scale: 1,
          borderRadius: "28px",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "center 62%",
            scrub: 0.5,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="mt-16 sm:mt-20">
      <section
        data-cta-card
        className="relative overflow-hidden rounded-[28px] bg-[#0a1220] px-8 py-14 text-white shadow-[0_36px_80px_-38px_rgba(10,18,32,0.55)] will-change-transform sm:px-14 sm:py-20"
      >
        {/* Subtle cobalt horizon aura inside the closing frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[42%] left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37,99,235,0.48) 0%, rgba(56,189,248,0.22) 48%, transparent 74%)",
          }}
        />

        <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div className="space-y-3">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
              Ready when you are.
            </h2>
            <p className="text-[15px] text-white/68 tabular-nums">
              +49 631 555 0192 · Industriestraße 24, Kaiserslautern
            </p>
          </div>

          <LiquidMetalButton href="/booking" size="md">
            <span>Book a service bay</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </LiquidMetalButton>
        </div>
      </section>
    </div>
  );
}
