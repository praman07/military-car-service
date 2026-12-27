"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProgressiveBlurLayer } from "@/components/ui/progressive-blur";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

export function ParallaxHero() {
  const heroRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Raw GSAP + ScrollTrigger yPercent depth parallax (inspired by @osmosupply/parallax-scrolling)
  // Kept on outer [data-parallax-layer] wrappers so it never collides with inner mouse X/Y springs.
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const triggerElement = el.querySelector("[data-parallax-layers]");
      if (!triggerElement) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0,
        },
      });

      const layers = [
        { layer: "1", yPercent: 70 }, // Sky — farthest back, lags deepest
        { layer: "2", yPercent: 52 }, // Rear clouds
        { layer: "3", yPercent: 38 }, // Headline tucks behind foreground depth
        { layer: "4", yPercent: 8 },  // Porsche 911 GT3 RS — rises fastest out of frame
        { layer: "5", yPercent: 22 }, // Foreground cloud veil
        { layer: "6", yPercent: 28 }, // CTA button
      ];

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(
            `[data-parallax-layer="${layerObj.layer}"]`,
          ),
          {
            yPercent: layerObj.yPercent,
            ease: "none",
          },
          idx === 0 ? undefined : "<",
        );
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Pointer parallax (pure X/Y translation, zero stretching)
  const backX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), {
    stiffness: 60,
    damping: 22,
  });
  const backY = useSpring(useTransform(my, [-0.5, 0.5], [-8, 8]), {
    stiffness: 60,
    damping: 22,
  });

  const midX = useSpring(useTransform(mx, [-0.5, 0.5], [-34, 34]), {
    stiffness: 90,
    damping: 20,
  });
  const midY = useSpring(useTransform(my, [-0.5, 0.5], [-16, 16]), {
    stiffness: 90,
    damping: 20,
  });

  const carX = useSpring(useTransform(mx, [-0.5, 0.5], [-48, 48]), {
    stiffness: 130,
    damping: 20,
  });
  const carY = useSpring(useTransform(my, [-0.5, 0.5], [-20, 20]), {
    stiffness: 130,
    damping: 20,
  });

  const frontCloudX = useSpring(useTransform(mx, [-0.5, 0.5], [-66, 66]), {
    stiffness: 140,
    damping: 18,
  });
  const frontCloudY = useSpring(useTransform(my, [-0.5, 0.5], [-22, 22]), {
    stiffness: 140,
    damping: 18,
  });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label="Hero showcase"
      className="relative h-[100dvh] w-full overflow-hidden bg-[#1e78c8]"
    >
      <div data-parallax-layers className="relative h-full w-full">
        {/* Layer 1 (Back): Sky — yPercent: 70 */}
        <div
          data-parallax-layer="1"
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <motion.div style={{ x: backX, y: backY, scale: 1.14 }} className="h-full w-full">
            <img
              src="/images/hero-sky.jpg"
              alt=""
              className="hero-drift-sky h-full w-full object-cover object-center select-none"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Layer 2 (Mid): Rear volumetric cloud bank — yPercent: 52 */}
        <div
          data-parallax-layer="2"
          className="pointer-events-none absolute inset-x-0 bottom-[-6%] z-10 h-[82%] will-change-transform"
        >
          <motion.div style={{ x: midX, y: midY, scale: 1.14 }} className="h-full w-full">
            <img
              src="/images/hero-clouds.png"
              alt=""
              className="hero-drift-back h-full w-full object-cover object-bottom select-none"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Layer 3 (Typography): Headline sits cleanly in sky depth — yPercent: 38 */}
        <div
          data-parallax-layer="3"
          className="pointer-events-none absolute inset-x-0 top-0 z-15 flex flex-col items-center px-5 pt-28 text-center sm:pt-32 will-change-transform"
        >
          <motion.h1
            initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, ease: [0.215, 0.61, 0.355, 1] }}
            className="text-balance text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-white drop-shadow-[0_4px_24px_rgba(12,42,84,0.28)]"
          >
            Precision care
            <br />
            for the cars you keep.
          </motion.h1>
        </div>

        {/* Layer 4 (Hero subject): Porsche 911 GT3 RS — yPercent: 8 (fastest upward exit relative to sky) */}
        <div
          data-parallax-layer="4"
          className="pointer-events-none absolute inset-0 z-20 will-change-transform"
        >
          <motion.div
            style={{ x: carX, y: carY }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.215, 0.61, 0.355, 1] }}
            className="flex h-full w-full items-center justify-center px-4 pt-24 sm:px-10 sm:pt-28"
          >
            <img
              src="/images/hero-gt3rs.png"
              alt="Red Porsche 911 GT3 RS floating between sunlit clouds"
              className="hero-float-car h-auto w-full max-w-[980px] object-contain drop-shadow-[0_38px_48px_rgba(0,0,0,0.34)] select-none"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Layer 5 (Foreground clouds): tucks car's lower edge into cloud depth — yPercent: 22 */}
        <div
          data-parallax-layer="5"
          className="pointer-events-none absolute inset-x-0 bottom-[-14%] z-25 h-[56%] opacity-80 will-change-transform"
        >
          <motion.div
            style={{ x: frontCloudX, y: frontCloudY, scale: 1.16 }}
            className="h-full w-full"
          >
            <img
              src="/images/hero-clouds.png"
              alt=""
              className="hero-drift-front h-full w-full object-cover object-bottom select-none"
              style={{
                maskImage:
                  "linear-gradient(to top, black 0%, black 38%, transparent 82%)",
                WebkitMaskImage:
                  "linear-gradient(to top, black 0%, black 38%, transparent 82%)",
              }}
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Layer 6 (CTA): single primary action — yPercent: 28 */}
        <div
          data-parallax-layer="6"
          className="absolute right-0 bottom-20 left-0 z-35 flex justify-center px-5 sm:bottom-10 will-change-transform"
        >
          <LiquidMetalButton href="/booking" size="md">
            <span>Book a service bay</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </LiquidMetalButton>
        </div>
      </div>

      {/* 4-Edge High-Intensity Progressive Blur framing the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-25 h-44"
        style={{
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          maskImage:
            "linear-gradient(to bottom, black 0%, rgba(0,0,0,0.65) 45%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, rgba(0,0,0,0.65) 45%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-48"
        style={{
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          maskImage:
            "linear-gradient(to top, black 0%, rgba(0,0,0,0.65) 48%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, black 0%, rgba(0,0,0,0.65) 48%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-25 w-36 sm:w-48"
        style={{
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          maskImage:
            "linear-gradient(to right, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-25 w-36 sm:w-48"
        style={{
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          maskImage:
            "linear-gradient(to left, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to left, black 0%, rgba(0,0,0,0.6) 45%, transparent 100%)",
        }}
      />

      {/* Primary 8-layer progressive blur dissolving clouds straight into pure #FFFFFF (matches CardDeal!) */}
      <ProgressiveBlurLayer
        direction="bottom"
        blurLayers={8}
        blurIntensity={1.6}
        className="absolute inset-x-0 bottom-0 z-25 h-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-80"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 32%, rgba(255,255,255,0.68) 68%, #ffffff 100%)",
        }}
      />
    </section>
  );
}
