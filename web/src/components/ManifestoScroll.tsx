"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STATEMENT =
  "German engineering precision. Plain-English clarity. Built for the cars you keep.";

export function ManifestoScroll() {
  const rootRef = useRef<HTMLElement>(null);
  const words = STATEMENT.split(" ");

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Word-by-word scroll illumination (calm editorial cadence)
      const wordEls = el.querySelectorAll("[data-word]");
      gsap.fromTo(
        wordEls,
        { opacity: 0.16, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: el.querySelector("[data-statement]"),
            start: "top 82%",
            end: "bottom 52%",
            scrub: 0.5,
          },
        },
      );

      // 2. Scroll-stretching photographic portal (expands gracefully from inset frame to near full-bleed)
      const frame = el.querySelector("[data-expand-frame]");
      const img = el.querySelector("[data-expand-img]");
      const caption = el.querySelector("[data-expand-caption]");

      if (frame && img) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el.querySelector("[data-expand-wrap]"),
            start: "top 88%",
            end: "center 42%",
            scrub: 0.5,
          },
        });

        tl.fromTo(
          frame,
          { scale: 0.82, borderRadius: "36px" },
          { scale: 1, borderRadius: "20px", ease: "none" },
          0,
        ).fromTo(
          img,
          { scale: 1.18, yPercent: -4 },
          { scale: 1.0, yPercent: 2, ease: "none" },
          0,
        );

        if (caption) {
          tl.fromTo(
            caption,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, ease: "none" },
            0.35,
          );
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Workshop philosophy"
      className="relative bg-white pt-16 pb-10 sm:pt-24 sm:pb-16"
    >
      {/* Editorial statement */}
      <div className="mx-auto max-w-[1160px] px-5 sm:px-10">
        <p
          data-statement
          className="text-balance text-[clamp(2.1rem,5.2vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-[#0b223d]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              data-word
              className="mr-[0.26em] inline-block will-change-transform"
            >
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Expanding photographic bay window */}
      <div
        data-expand-wrap
        className="mx-auto mt-14 max-w-[1440px] px-4 sm:mt-20 sm:px-8"
      >
        <div
          data-expand-frame
          className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-[#edf2f8] shadow-[0_36px_80px_-40px_rgba(11,34,61,0.28)] will-change-transform sm:aspect-[21/10]"
        >
          <img
            data-expand-img
            src="/images/work-porsche-bay.jpg"
            alt="Silver Porsche 911 raised inside the Kaiserslautern workshop bay"
            className="h-full w-full object-cover object-center will-change-transform select-none"
            draggable={false}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081326]/55 via-transparent to-transparent" />
          <div
            data-expand-caption
            className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 px-6 pb-6 text-white sm:px-10 sm:pb-8"
          >
            <div className="text-[13.5px] font-medium tracking-[0.01em] text-white/90">
              Industriestraße 24 · Kaiserslautern
            </div>
            <div className="flex items-center gap-6 text-[13px] font-medium text-white/80 tabular-nums">
              <span>Mon–Fri 08:00–18:00</span>
              <span className="hidden sm:inline">Sat 09:00–14:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
