"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera, FileCheck2, KeyRound } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Digital Drop-Off",
    line: "Photo check-in and bay assignment in under ten minutes.",
    tag: "Same-day intake",
    icon: Camera,
    surface:
      "bg-white text-[#0b223d] border border-black/[0.08] shadow-[0_24px_60px_-34px_rgba(11,34,61,0.16)]",
    accent: "text-[#2563eb]",
    badge: "bg-[#eff6ff] text-[#2563eb]",
    muted: "text-[#5c6f84]",
    stickyTop: "top-[16vh]",
  },
  {
    num: "02",
    title: "Written Quote First",
    line: "Parts, labor, and exact hours approved before a wrench turns.",
    tag: "Zero surprise bills",
    icon: FileCheck2,
    surface:
      "bg-gradient-to-br from-[#eff6ff] via-[#e7f1fe] to-[#dcebff] text-[#0b223d] border border-[#2563eb]/15 shadow-[0_26px_64px_-34px_rgba(37,99,235,0.22)]",
    accent: "text-[#1d4ed8]",
    badge: "bg-white/85 text-[#1d4ed8]",
    muted: "text-[#475d75]",
    stickyTop: "top-[20vh]",
  },
  {
    num: "03",
    title: "Road-Tested Handover",
    line: "Clean bay exit with itemized USAREUR VAT-free documentation.",
    tag: "VAT ready",
    icon: KeyRound,
    surface:
      "bg-gradient-to-br from-[#0b172c] via-[#0e203b] to-[#132f55] text-white border border-white/10 shadow-[0_30px_70px_-30px_rgba(8,20,40,0.45)]",
    accent: "text-[#7dd3fc]",
    badge: "bg-white/10 text-[#93c5fd]",
    muted: "text-white/70",
    stickyTop: "top-[24vh]",
  },
];

export function ProcessStack() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const nextCard = cards[i + 1];
        gsap.to(card, {
          scale: 0.93,
          y: -14,
          opacity: 0.62,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top 82%",
            end: "top 24%",
            scrub: 0.5,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="How the workshop works"
      className="relative bg-[#f4f4f6] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Sticky editorial intro */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[22vh]">
            <h2 className="text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.04] font-semibold tracking-[-0.038em] text-[#0b223d]">
              Three steps.
              <br />
              <span className="text-[#5c6f84]">Zero surprises.</span>
            </h2>
            <p className="mt-5 max-w-[34ch] text-[15.5px] leading-[1.6] text-[#5c6f84]">
              Every job follows one transparent rhythm from bay intake to key
              handover.
            </p>
          </div>
        </div>

        {/* Sticky stacked cards with non-pinning GSAP depth tuck */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                data-stack-card
                className={`sticky ${step.stickyTop} flex min-h-[260px] flex-col justify-between rounded-[28px] p-8 will-change-transform sm:min-h-[300px] sm:p-11 ${step.surface}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.01em] ${step.badge}`}
                  >
                    {step.tag}
                  </span>
                  <Icon className={`size-6 ${step.accent}`} strokeWidth={1.7} />
                </div>

                <div className="mt-10 flex items-end justify-between gap-6">
                  <div className="max-w-[34ch]">
                    <h3 className="text-[clamp(1.65rem,2.8vw,2.35rem)] leading-[1.06] font-semibold tracking-[-0.03em]">
                      {step.title}
                    </h3>
                    <p className={`mt-3 text-[15px] leading-[1.55] ${step.muted}`}>
                      {step.line}
                    </p>
                  </div>
                  <span
                    className={`hidden shrink-0 text-[clamp(2.8rem,4.8vw,4rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums opacity-25 sm:block`}
                  >
                    {step.num}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
