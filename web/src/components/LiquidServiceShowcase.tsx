"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

type ServiceSlide = {
  index: string;
  label: string;
  duration: string;
  price: string;
  image: string;
  alt: string;
  href: string;
};

const SERVICES: ServiceSlide[] = [
  {
    index: "01",
    label: "Maintenance",
    duration: "60m",
    price: "€149",
    image: "/images/service-oil.jpg",
    alt: "Synthetic oil exchange and OEM filter service",
    href: "/services",
  },
  {
    index: "02",
    label: "Brakes",
    duration: "90m",
    price: "€289",
    image: "/images/service-brake.jpg",
    alt: "Cross-drilled rotor and caliper inspection",
    href: "/services",
  },
  {
    index: "03",
    label: "Diagnostics",
    duration: "45m",
    price: "€95",
    image: "/images/service-diagnostics.jpg",
    alt: "ECU telemetry waveform scan in daylight bay",
    href: "/services",
  },
  {
    index: "04",
    label: "VAT & Fleet",
    duration: "USAREUR",
    price: "Tax-Free",
    image: "/images/workshop.jpg",
    alt: "Spotless Kaiserslautern service bay facility",
    href: "/booking",
  },
];

/**
 * Editorial sliced letterform inspired by vibrant.design/feed/xr0pzju-glitch-letterform-animation.
 * Restrained horizontal slices + whisper-soft chromatic aberration edge split on change.
 */
function SlicedIndex({ value, shift }: { value: string; shift: number }) {
  return (
    <div className="relative h-[1.02em] w-[2.15ch] select-none font-semibold leading-none tracking-[-0.06em] tabular-nums text-[clamp(6.5rem,14vw,12.5rem)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={value}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.215, 0.61, 0.355, 1] }}
          className="relative h-full w-full"
        >
          {/* Subtle cyan/cobalt chromatic ghost */}
          <motion.span
            aria-hidden="true"
            initial={{ x: -16, opacity: 0.72 }}
            animate={{ x: -shift * 4.5, opacity: 0.26 }}
            exit={{ x: 14, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 text-[#38bdf8] mix-blend-multiply"
            style={{ clipPath: "inset(0 0 60% 0)" }}
          >
            {value}
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ x: 14, opacity: 0.45 }}
            animate={{ x: shift * 3.5, opacity: 0.16 }}
            exit={{ x: -12, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 text-[#f43f5e]/70 mix-blend-multiply"
            style={{ clipPath: "inset(42% 0 24% 0)" }}
          >
            {value}
          </motion.span>

          {/* 3 crisp horizontal slices settling into exact alignment */}
          <motion.span
            aria-hidden="true"
            initial={{ x: -20, filter: "blur(3px)" }}
            animate={{ x: shift * -2.2, filter: "blur(0px)" }}
            exit={{ x: 18, filter: "blur(3px)" }}
            transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[#0b223d]"
            style={{ clipPath: "inset(0 0 66% 0)" }}
          >
            {value}
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ x: 24, filter: "blur(2px)" }}
            animate={{ x: shift * 3.4, filter: "blur(0px)" }}
            exit={{ x: -22, filter: "blur(2px)" }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 block text-[#0b223d]"
            style={{ clipPath: "inset(33% 0 33% 0)" }}
          >
            {value}
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ x: -14, filter: "blur(3px)" }}
            animate={{ x: shift * -1.4, filter: "blur(0px)" }}
            exit={{ x: 16, filter: "blur(3px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 block text-[#0b223d]"
            style={{ clipPath: "inset(66% 0 0 0)" }}
          >
            {value}
          </motion.span>
          <span className="sr-only">{value}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function LiquidServiceShowcase() {
  const [active, setActive] = useState(0);
  const [hoverShift, setHoverShift] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lensX = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), {
    stiffness: 110,
    damping: 20,
  });
  const lensY = useSpring(useTransform(my, [-0.5, 0.5], [-12, 12]), {
    stiffness: 110,
    damping: 20,
  });
  const gleamX = useSpring(useTransform(mx, [-0.5, 0.5], [-36, 36]), {
    stiffness: 90,
    damping: 22,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    mx.set(nx);
    my.set(ny);
    setHoverShift(nx * 2.2);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setHoverShift(0);
  };

  const prev = () => setActive((i) => (i - 1 + SERVICES.length) % SERVICES.length);
  const next = () => setActive((i) => (i + 1) % SERVICES.length);
  const current = SERVICES[active];

  return (
    <section
      aria-label="Core service capabilities"
      className="relative overflow-hidden bg-white py-20 text-[#0b223d] sm:py-28"
    >
      {/* Whisper-soft radial blue air behind the liquid glass stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[60%] h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(147,197,253,0.34) 0%, rgba(219,234,254,0.22) 45%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Clean minimal top bar: section heading + pill selector */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/[0.06] pb-8 md:flex-row md:items-end">
          <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#0b223d]">
            Service Bay
          </h2>

          <div
            role="tablist"
            aria-label="Select service"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SERVICES.map((svc, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={svc.index}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                    selected
                      ? "text-[#0b223d]"
                      : "text-[#64748b] hover:text-[#0b223d]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="service-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#2563eb]/15 bg-[#edf4ff]"
                    />
                  )}
                  <span className="relative text-[11.5px] tabular-nums opacity-60">
                    {svc.index}
                  </span>
                  <span className="relative">{svc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main interactive stage: Sliced Chromatic Letterform + Liquid Glass Optical Carousel */}
        <div
          ref={stageRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          className="mt-12 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left: Sliced Letterform Index + Minimal Single-Line Metadata */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <SlicedIndex value={current.index} shift={hoverShift} />

            <div className="space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.label}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-wrap items-baseline gap-x-5 gap-y-2"
                >
                  <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-semibold tracking-[-0.03em] text-[#0b223d]">
                    {current.label}
                  </h3>
                  <span className="text-[15px] font-medium tabular-nums text-[#2563eb]">
                    {current.price}
                  </span>
                  <span className="text-[14px] tabular-nums text-[#64748b]">
                    {current.duration}
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous service"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#0b223d] transition-all hover:border-[#2563eb]/30 hover:bg-[#f4f8ff]"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next service"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#0b223d] transition-all hover:border-[#2563eb]/30 hover:bg-[#f4f8ff]"
                >
                  <ArrowRight className="size-4" />
                </button>

                <Link
                  href={current.href}
                  prefetch
                  className="group ml-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0b223d] transition-colors hover:text-[#2563eb]"
                >
                  <span>Explore service</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Liquid Glass Carousel Stage (inspired by vibrant.design/feed/e0t1go4-liquid-glass-carousel) */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[32px] bg-[#edf3fb] shadow-[0_32px_70px_-34px_rgba(11,34,61,0.28)]">
              {/* Sliding photographic strip with smooth inertial spring */}
              <motion.div
                animate={{ x: `-${active * 100}%` }}
                transition={{
                  type: "spring",
                  stiffness: 170,
                  damping: 26,
                  mass: 0.9,
                }}
                className="flex h-full w-full"
              >
                {SERVICES.map((svc, idx) => {
                  const isActive = idx === active;
                  return (
                    <div
                      key={svc.index}
                      className="relative h-full w-full shrink-0 overflow-hidden"
                    >
                      <motion.img
                        src={svc.image}
                        alt={svc.alt}
                        draggable={false}
                        animate={{
                          scale: isActive ? 1.02 : 1.09,
                          filter: isActive ? "blur(0px)" : "blur(4px)",
                        }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full object-cover select-none"
                      />
                    </div>
                  );
                })}
              </motion.div>

              {/* Soft optical vignette blending photo into liquid-glass rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[32px]"
                style={{
                  boxShadow:
                    "inset 0 0 0 1px rgba(255,255,255,0.55), inset 0 24px 60px -24px rgba(255,255,255,0.45), inset 0 -24px 60px -24px rgba(11,34,61,0.2)",
                }}
              />

              {/* Central Liquid-Glass Refraction Lens */}
              <motion.div
                aria-hidden="true"
                style={{ x: lensX, y: lensY }}
                className="pointer-events-none absolute top-1/2 left-1/2 h-[64%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              >
                {/* Optical glass ring with subtle chromatic prism edges */}
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    backdropFilter: "saturate(1.22) brightness(1.04)",
                    WebkitBackdropFilter: "saturate(1.22) brightness(1.04)",
                    boxShadow: [
                      "inset 0 0 0 1.5px rgba(255,255,255,0.72)",
                      "inset 4px 0 18px rgba(56,189,248,0.28)",
                      "inset -4px 0 18px rgba(196,181,253,0.24)",
                      "inset 0 16px 36px rgba(255,255,255,0.22)",
                      "0 24px 60px -20px rgba(11,34,61,0.34)",
                    ].join(", "),
                    background:
                      "radial-gradient(circle at 32% 24%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 48%, rgba(56,189,248,0.06) 100%)",
                  }}
                />
                {/* Moving specular highlight ribbon */}
                <motion.div
                  style={{ x: gleamX }}
                  className="absolute top-[10%] left-1/2 h-[18%] w-[54%] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/55 to-transparent blur-[8px]"
                />
              </motion.div>

              {/* Subtle progress dots bottom-center */}
              <div className="absolute right-0 bottom-5 left-0 flex items-center justify-center gap-2">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.index}
                    type="button"
                    aria-label={`View ${svc.label}`}
                    onClick={() => setActive(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === active
                        ? "w-7 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                        : "w-1.5 bg-white/55 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless dissolve into #f4f4f6 where LiveAuraBg + ArcGallery starts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#f4f4f6]"
      />
    </section>
  );
}
