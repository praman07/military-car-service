"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ScrollVideoHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let targetTime = 0;
    let currentTime = 0;
    let duration = 0;
    let ready = false;

    const onMeta = () => {
      duration = video.duration || 0;
      ready = duration > 0;
      video.pause();
    };

    if (video.readyState >= 1) onMeta();
    else video.addEventListener("loadedmetadata", onMeta);

    const updateTarget = () => {
      if (!ready) return;
      const rect = container.getBoundingClientRect();
      const maxScroll = Math.max(1, container.offsetHeight - window.innerHeight);
      const scrolled = Math.min(Math.max(0, -rect.top), maxScroll);
      targetTime = (scrolled / maxScroll) * duration;
    };

    const tick = () => {
      if (ready && !video.seeking) {
        const diff = targetTime - currentTime;
        if (Math.abs(diff) > 0.008) {
          currentTime += diff * 0.16;
          video.currentTime = currentTime;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    updateTarget();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      video.removeEventListener("loadedmetadata", onMeta);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Hero showcase"
      className="relative h-[240vh] w-full bg-[#0b0c0e]"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0b0c0e] px-5 pt-20 pb-12 sm:px-8">
        {/* Sharp natural-proportion video frame with progressive feathered blur blend into #0b0c0e */}
        <div className="relative w-full max-w-[960px]">
          <div className="relative overflow-hidden rounded-[22px] bg-[#0b0c0e]">
            <video
              ref={videoRef}
              src="/videos/hero.mp4"
              muted
              playsInline
              preload="auto"
              className="block h-auto w-full object-contain"
              style={{
                maskImage:
                  "radial-gradient(ellipse 92% 90% at 50% 50%, black 66%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 92% 90% at 50% 50%, black 66%, transparent 100%)",
              }}
            />

            {/* Soft edge-blur ring so every side melts seamlessly into the page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                maskImage:
                  "radial-gradient(ellipse 84% 82% at 50% 50%, transparent 62%, black 98%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 84% 82% at 50% 50%, transparent 62%, black 98%)",
              }}
            />
          </div>

          {/* Subtle minimal corner button tucked cleanly below/right of the video */}
          <div className="mt-5 flex justify-end">
            <Link
              href="/booking"
              prefetch
              className="btn-shimmer btn-hero-cta group inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-[13.5px] font-semibold tracking-[-0.01em] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Book a service bay</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
