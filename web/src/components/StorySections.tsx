"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { InteractiveDots } from "@/components/ui/interactive-dots";
import { BrandMarques } from "@/components/BrandMarques";

/**
 * Chapter 1 — The Arrival
 * Live dot physics + scroll-linked fade-in blur + silky inset-round clip-path morph (zero corner glitches).
 */
export function ArrivalChapter() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 48%"],
  });

  const textOpacity = useTransform(scrollYProgress, [0.06, 0.62], [0, 1]);
  const textBlur = useTransform(
    scrollYProgress,
    [0.06, 0.62],
    ["blur(12px)", "blur(0px)"],
  );
  const textY = useTransform(scrollYProgress, [0.06, 0.62], [28, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], [28, -10]);

  // Smooth rounded-inset clip-path morph — zero polygon corner clipping glitches
  const clipMorph = useTransform(
    scrollYProgress,
    [0, 0.85],
    [
      "inset(10% 8% 10% 8% round 40px)",
      "inset(0% 0% 0% 0% round 28px)",
    ],
  );

  return (
    <section
      ref={ref}
      aria-label="Workshop overview"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="absolute inset-0 opacity-80">
        <InteractiveDots spacing={26} />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
        <motion.div
          style={{ opacity: textOpacity, filter: textBlur, y: textY }}
          className="space-y-6 will-change-transform lg:col-span-5"
        >
          <span className="inline-flex items-center rounded-full bg-[#edf4ff] px-3.5 py-1.5 text-[13px] font-medium text-[#1d4ed8]">
            Kaiserslautern, Germany
          </span>
          <h2 className="max-w-[12ch] text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.01] font-semibold tracking-[-0.045em] text-[#0f172a]">
            A quieter kind of workshop.
          </h2>
          <p className="max-w-[30ch] text-[clamp(1.05rem,1.4vw,1.22rem)] leading-[1.55] text-[#475569]">
            Honest car care in plain English.
          </p>
        </motion.div>

        <motion.div
          style={{ y: imgY }}
          className="will-change-transform lg:col-span-7 lg:-mr-6"
        >
          <motion.div
            style={{ clipPath: clipMorph }}
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#edf2f7] shadow-[0_36px_76px_-36px_rgba(15,23,42,0.26)] will-change-[clip-path]"
          >
            <motion.img
              style={{ scale: imgScale }}
              src="/images/work-porsche-bay.jpg"
              alt="Silver Porsche 911 on a flush lift inside the Kaiserslautern workshop bay"
              className="h-full w-full object-cover object-center will-change-transform select-none"
              draggable={false}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Chapter 2 — Brands we work on (marquee)
 */
export function MarquesWhisper() {
  return (
    <section
      aria-label="Brands we work on"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      {/* Live inconsistent bluish fire-like plumes (pure sky/cobalt, zero purple) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 24%, black 76%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 24%, black 76%, transparent 100%)",
        }}
      >
        <div
          className="navy-plume-1 absolute bottom-[-10%] left-[2%] h-[96%] w-[19vw] rounded-[48%_52%_42%_58%/70%_60%_40%_30%] blur-[52px]"
          style={{
            background:
              "linear-gradient(0deg, rgba(2,132,199,0.22) 0%, rgba(56,189,248,0.16) 46%, transparent 90%)",
          }}
        />
        <div
          className="navy-plume-2 absolute bottom-[-18%] left-[19%] h-[68%] w-[26vw] rounded-[58%_42%_54%_46%/62%_70%_30%_38%] blur-[60px]"
          style={{
            background:
              "linear-gradient(0deg, rgba(3,105,161,0.18) 0%, rgba(14,165,233,0.13) 50%, transparent 92%)",
          }}
        />
        <div
          className="navy-plume-3 absolute top-[-14%] left-[41%] h-[110%] w-[16vw] rounded-[42%_58%_48%_52%/72%_52%_48%_28%] blur-[48px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,165,233,0.2) 0%, rgba(125,211,252,0.14) 52%, transparent 92%)",
          }}
        />
        <div
          className="navy-plume-4 absolute bottom-[-12%] left-[57%] h-[84%] w-[24vw] rounded-[60%_40%_45%_55%/64%_58%_42%_36%] blur-[64px]"
          style={{
            background:
              "linear-gradient(0deg, rgba(29,78,216,0.14) 0%, rgba(56,189,248,0.14) 48%, transparent 90%)",
          }}
        />
        <div
          className="navy-plume-5 absolute bottom-[-8%] right-[1%] h-[104%] w-[18vw] rounded-[45%_55%_60%_40%/74%_56%_44%_26%] blur-[50px]"
          style={{
            background:
              "linear-gradient(0deg, rgba(14,165,233,0.22) 0%, rgba(96,165,250,0.13) 44%, transparent 88%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 text-center sm:px-10">
        <h2
          className="text-[clamp(2.1rem,3.8vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-[#0f172a]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Brands we work on
        </h2>
      </div>

      <div className="marquee-wrap relative z-10 mt-16 overflow-hidden py-8">
        <BrandMarques />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 sm:w-56"
          style={{
            background:
              "linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0.72) 52%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 sm:w-56"
          style={{
            background:
              "linear-gradient(to left, #ffffff 0%, rgba(255,255,255,0.72) 52%, transparent 100%)",
          }}
        />
      </div>
    </section>
  );
}

/**
 * Chapter 3 — 3-Column Bento Mosaic
 * Slightly taller presence with clean gradient white blends strictly outside the cards (z-0),
 * selective machined corner chamfers, inverted bottom-right button notch on the centerpiece card,
 * and inverted top-right €289 pill notch on the Brakes & laser alignment card.
 */
export function CraftBento() {
  return (
    <section
      aria-label="Core workshop services"
      className="relative bg-[#070a10] py-60 sm:py-72"
      style={{
        // Pure cubic-eased #ffffff <-> #070a10 alpha ramps (zero hue shifts, zero Mach banding, zero rows)
        backgroundImage: [
          "linear-gradient(to bottom, rgba(255,255,255,1) 0px, rgba(255,255,255,0.96) 24px, rgba(255,255,255,0.88) 54px, rgba(255,255,255,0.74) 88px, rgba(255,255,255,0.56) 126px, rgba(255,255,255,0.38) 166px, rgba(255,255,255,0.22) 208px, rgba(255,255,255,0.11) 248px, rgba(255,255,255,0.04) 284px, rgba(255,255,255,0) 320px)",
          "linear-gradient(to top, rgba(255,255,255,1) 0px, rgba(255,255,255,0.96) 24px, rgba(255,255,255,0.88) 54px, rgba(255,255,255,0.74) 88px, rgba(255,255,255,0.56) 126px, rgba(255,255,255,0.38) 166px, rgba(255,255,255,0.22) 208px, rgba(255,255,255,0.11) 248px, rgba(255,255,255,0.04) 284px, rgba(255,255,255,0) 320px)",
        ].join(", "),
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* LEFT COLUMN (3 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-3">
            <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-[24px] bg-[#dfe8fb] p-5 text-[#0f172a]">
              <p className="max-w-[19ch] text-[14.5px] leading-[1.38] font-medium">
                Maintained to factory specs with clear pricing
              </p>
              <div className="mt-5 aspect-[4/4.2] w-full overflow-hidden rounded-[16px] bg-white">
                <img
                  src="/images/work-porsche-bay.jpg"
                  alt="Silver Porsche 911 in the workshop bay"
                  className="h-full w-full object-cover select-none"
                  draggable={false}
                />
              </div>
            </div>

            <div
              className="flex flex-col justify-between overflow-hidden bg-[#3b6bf6] p-5 text-white"
              style={{
                borderRadius: "24px 0 24px 24px",
                clipPath:
                  "polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%)",
              }}
            >
              <div className="flex items-start justify-between gap-2 pr-4">
                <span className="inline-flex items-center rounded-full border border-white/35 bg-white/12 px-2.5 py-1 text-[11px] font-medium">
                  ECU Diagnostics
                </span>
                <span
                  className="text-[36px] leading-none font-semibold tracking-[-0.04em] tabular-nums"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  €95
                </span>
              </div>
              <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#0b182d]">
                <img
                  src="/images/service-diagnostics.jpg"
                  alt="Live diagnostic telemetry tablet"
                  className="h-full w-full object-cover select-none"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* CENTER COLUMN (6 cols) — Notched bottom-right cutout isolating the cobalt button */}
          <div className="relative flex flex-col lg:col-span-6">
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-[#f3f7ff] to-[#e0f2fe] p-8 text-[#0f172a] sm:p-11">
              <div className="flex items-center justify-between gap-4 text-[13px] font-medium text-[#334155]">
                <span>Kaiserslautern Workshop</span>
                <span className="tabular-nums">Mon–Sat</span>
              </div>

              <div className="space-y-2 py-12">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <h2
                    className="text-[clamp(2.8rem,5.4vw,4.9rem)] leading-[1.0] font-medium tracking-[-0.048em] text-[#0f172a]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Precision
                  </h2>
                  <span className="inline-flex h-14 w-14 overflow-hidden rounded-[16px] bg-[#0f172a] shadow-sm sm:h-16 sm:w-16">
                    <img
                      src="/images/service-oil.jpg"
                      alt=""
                      className="h-full w-full object-cover select-none"
                      draggable={false}
                    />
                  </span>
                  <span className="inline-flex h-14 w-14 overflow-hidden rounded-[16px] bg-[#0f172a] shadow-sm sm:h-16 sm:w-16">
                    <img
                      src="/images/service-brake.jpg"
                      alt=""
                      className="h-full w-full object-cover select-none"
                      draggable={false}
                    />
                  </span>
                </div>
                <div
                  className="text-[clamp(2.8rem,5.4vw,4.9rem)] leading-[1.0] font-medium tracking-[-0.048em] text-[#0f172a]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Care for Every
                </div>
                <div
                  className="text-[clamp(2.8rem,5.4vw,4.9rem)] leading-[1.0] font-medium tracking-[-0.048em] text-[#0f172a]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Mile Ahead
                </div>
              </div>

              <div className="flex items-center pr-24">
                <p className="max-w-[30ch] text-[15px] leading-[1.45] text-[#334155]">
                  Clear written quotes before any wrench turns.
                </p>
              </div>
            </div>

            {/* Inverted rounded corner cutout carved out of the white card in #070a10 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-[78px] w-[78px] rounded-tl-[28px] bg-[#070a10]"
            />
            {/* Concave fillet curve above the notch */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-0 bottom-[78px] h-6 w-6"
            >
              <path d="M24 0V24H0C13.255 24 24 13.255 24 0Z" fill="#070a10" />
            </svg>
            {/* Concave fillet curve left of the notch */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-[78px] bottom-0 h-6 w-6"
            >
              <path d="M24 0V24H0C13.255 24 24 13.255 24 0Z" fill="#070a10" />
            </svg>

            {/* Detached floating cobalt button nested cleanly inside the cutout notch */}
            <Link
              href="/booking"
              prefetch
              aria-label="Book a service bay"
              className="press-scale group absolute right-0 bottom-0 z-10 flex h-[64px] w-[64px] items-center justify-center rounded-[18px] bg-[#3b6bf6] text-white shadow-[0_12px_28px_-8px_rgba(59,107,246,0.55)] transition-colors hover:bg-[#2563eb]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-200 ease-out group-hover:translate-y-0.5"
              >
                <path
                  d="M4 7l8 5 8-5M4 13l8 5 8-5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* RIGHT COLUMN (3 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-3">
            <div
              className="flex flex-col justify-between bg-[#3b6bf6] p-6 text-white"
              style={{
                borderRadius: "24px 24px 24px 0",
                clipPath:
                  "polygon(0 0, 100% 0, 100% 100%, 32px 100%, 0 calc(100% - 32px))",
              }}
            >
              <div
                className="text-[clamp(3rem,4.6vw,4.2rem)] leading-none font-medium tracking-[-0.05em] tabular-nums"
                style={{ fontFamily: "var(--font-display)" }}
              >
                60m
              </div>
              <div className="mt-10 flex items-center justify-between gap-3 pl-3">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex h-8 items-center justify-center rounded-full bg-white px-3 text-[11.5px] font-semibold text-[#0f172a]">
                    Oil
                  </span>
                  <span className="inline-flex h-8 items-center justify-center rounded-full bg-[#dbeafe] px-3 text-[11.5px] font-semibold text-[#1d4ed8] tabular-nums">
                    €149
                  </span>
                </div>
                <span className="max-w-[14ch] text-end text-[12px] leading-[1.35] text-white/90">
                  Maintenance ready same day
                </span>
              </div>
            </div>

            {/* Brakes & laser alignment card with inverted top-right notch isolating the €289 pill */}
            <div className="relative flex flex-1 flex-col">
              <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-[24px] bg-[#e6edf8] p-5 text-[#0f172a]">
                <div className="flex items-start pr-20">
                  <span className="max-w-[14ch] text-[14.5px] leading-[1.35] font-medium">
                    Brakes &amp; laser alignment
                  </span>
                </div>
                <div className="mt-5 aspect-[4/4.6] w-full overflow-hidden rounded-[16px] bg-[#0f172a]">
                  <img
                    src="/images/work-wheel-alignment.jpg"
                    alt="Laser wheel alignment calibration on forged alloy wheel"
                    className="h-full w-full object-cover select-none"
                    draggable={false}
                  />
                </div>
              </div>

              {/* Inverted rounded corner pocket carved out of the top-right corner in #070a10 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-[48px] w-[82px] rounded-bl-[22px] bg-[#070a10]"
              />
              {/* Concave fillet curve left of the notch */}
              <svg
                aria-hidden="true"
                viewBox="0 0 22 22"
                className="pointer-events-none absolute top-0 right-[82px] h-[22px] w-[22px]"
              >
                <path d="M22 0H0C12.15 0 22 9.85 22 22V0Z" fill="#070a10" />
              </svg>
              {/* Concave fillet curve below the notch */}
              <svg
                aria-hidden="true"
                viewBox="0 0 22 22"
                className="pointer-events-none absolute top-[48px] right-0 h-[22px] w-[22px]"
              >
                <path d="M22 0H0C12.15 0 22 9.85 22 22V0Z" fill="#070a10" />
              </svg>

              {/* Detached floating €289 price pill inside the cutout notch */}
              <span className="absolute top-0 right-0 z-10 inline-flex h-[38px] min-w-[70px] items-center justify-center rounded-full bg-[#3b6bf6] px-3.5 text-[13px] font-semibold text-white tabular-nums shadow-[0_8px_20px_-6px_rgba(59,107,246,0.5)]">
                €289
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
