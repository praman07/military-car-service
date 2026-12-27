"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Calendar, Home, Phone, Wrench } from "lucide-react";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Wrench },
  { href: "/booking", label: "Booking", icon: Calendar },
  { href: "/contact", label: "Contact", icon: Phone },
];

export function Navbar() {
  const pathname = usePathname();
  const [isDesktop, setIsDesktop] = useState(true);
  const [isCondensed, setIsCondensed] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollY } = useScroll();

  // Silky damped continuous progress (0 at hero top → 1 once scrolled 190px)
  const raw = useTransform(scrollY, [16, 190], [0, 1], { clamp: true });
  const t = useSpring(raw, { stiffness: 240, damping: 32, mass: 0.65 });

  useEffect(() => {
    return t.on("change", (v) => setIsCondensed(v > 0.55));
  }, [t]);

  // Continuous pixel-by-pixel interpolated properties
  const blurTopOpacity = useTransform(t, [0, 0.72], [1, 0]);
  const barMaxWidth = useTransform(t, [0, 1], [1280, 656]);
  const headerPadTop = useTransform(t, [0, 1], [0, 14]);
  const capsuleHeight = useTransform(t, [0, 1], [72, 56]);
  const capsulePadX = useTransform(t, [0, 1], [0, 20]);
  const capsuleRadius = useTransform(t, [0, 1], [0, 999]);
  const capsuleGap = useTransform(t, [0, 1], [16, 20]);
  const navGap = useTransform(t, [0, 1], [10, 4]);
  const outerGap = useTransform(t, [0, 1], [16, 12]);
  const linkPadX = useTransform(t, [0, 1], [14, 14]);
  const linkPadY = useTransform(t, [0, 1], [7, 7]);

  // Smooth frosted white capsule materialization with richer neutral black shadow
  const capsuleBg = useTransform(
    t,
    [0, 0.15, 1],
    ["rgba(255,255,255,0)", "rgba(255,255,255,0.22)", "rgba(255,255,255,0.95)"],
  );
  const capsuleBorder = useTransform(
    t,
    [0, 0.25, 1],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.03)", "rgba(0,0,0,0.08)"],
  );
  const capsuleShadow = useTransform(
    t,
    [0, 0.3, 1],
    [
      "0 18px 42px -12px rgba(0,0,0,0)",
      "0 18px 42px -12px rgba(0,0,0,0.06)",
      "0 18px 42px -12px rgba(0,0,0,0.24), 0 4px 12px -4px rgba(0,0,0,0.08)",
    ],
  );
  const capsuleBlur = useTransform(t, [0, 1], ["blur(0px)", "blur(18px)"]);

  // Smooth right CTA capsule padding & shell
  const ctaPad = useTransform(t, [0, 1], [0, 6]);

  // Smooth wordmark cross-morph: "Military Car Service" → "MCS" (generous width, zero clipping)
  const fullNameOpacity = useTransform(t, [0, 0.42], [1, 0]);
  const fullNameMaxW = useTransform(t, [0, 0.68], [210, 0]);
  const shortNameOpacity = useTransform(t, [0.46, 0.92], [0, 1]);
  const shortNameMaxW = useTransform(t, [0.38, 1], [0, 58]);
  const spacerWidth = useTransform(t, [0, 1], [68, 0]);

  return (
    <>
      {/* Progressive blur from the top edge — fades out smoothly tied to scroll */}
      <motion.div
        style={{ opacity: blurTopOpacity }}
        className="progressive-blur-top"
        aria-hidden="true"
      >
        <div className="pt-b1" />
        <div className="pt-b2" />
        <div className="pt-b3" />
      </motion.div>

      {/* Continuous pixel-by-pixel morphing header: borderless on hero → split white capsules */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 px-5 sm:px-8">
        <motion.div
          style={{
            maxWidth: isDesktop ? barMaxWidth : 1280,
            paddingTop: headerPadTop,
            columnGap: outerGap,
          }}
          className="pointer-events-auto mx-auto flex items-center justify-between will-change-[max-width,padding-top]"
        >
          {/* Left main capsule */}
          <motion.div
            style={
              isDesktop
                ? {
                    height: capsuleHeight,
                    paddingInline: capsulePadX,
                    borderRadius: capsuleRadius,
                    columnGap: capsuleGap,
                    backgroundColor: capsuleBg,
                    borderColor: capsuleBorder,
                    boxShadow: capsuleShadow,
                    backdropFilter: capsuleBlur,
                    WebkitBackdropFilter: capsuleBlur,
                  }
                : { height: 64 }
            }
            className="flex flex-1 items-center justify-between border border-transparent will-change-[height,padding,border-radius,background-color]"
          >
            {/* Brand link with smooth wordmark cross-morph */}
            <Link
              href="/"
              prefetch
              aria-label="Military Car Service home"
              className="group flex shrink-0 items-center gap-2 text-[15.5px] font-semibold tracking-[-0.02em] text-[#111215] transition-opacity hover:opacity-85 active:scale-[0.96]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-110"
              >
                <path
                  d="M4 7l8 5 8-5M4 13l8 5 8-5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {isDesktop ? (
                <span className="relative flex items-center whitespace-nowrap">
                  <motion.span
                    style={{
                      opacity: fullNameOpacity,
                      maxWidth: fullNameMaxW,
                    }}
                    className="inline-block overflow-hidden whitespace-nowrap pr-0.5"
                  >
                    Military Car Service
                  </motion.span>
                  <motion.span
                    style={{
                      opacity: shortNameOpacity,
                      maxWidth: shortNameMaxW,
                    }}
                    className="inline-block overflow-hidden whitespace-nowrap pr-1"
                    aria-hidden="true"
                  >
                    MCS
                  </motion.span>
                </span>
              ) : (
                <span className="whitespace-nowrap">Military Car Service</span>
              )}
            </Link>

            {/* Primary nav links smoothly glide closer together */}
            <motion.nav
              aria-label="Primary"
              onMouseLeave={() => setHoveredHref(null)}
              style={{ columnGap: navGap }}
              className="hidden items-center md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const isHovered = hoveredHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className="relative isolate whitespace-nowrap text-[14.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
                  >
                    <motion.span
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 520, damping: 28 }}
                      style={{
                        paddingInline: linkPadX,
                        paddingBlock: linkPadY,
                      }}
                      className={`relative block rounded-full transition-colors duration-200 ${
                        isCondensed
                          ? active || isHovered
                            ? "text-[#0f172a]"
                            : "text-[#475569]"
                          : `bg-white shadow-[0_2px_10px_-2px_rgba(0,0,0,0.1)] ${
                              active || isHovered
                                ? "text-[#0f172a]"
                                : "text-[#475569]"
                            }`
                      }`}
                    >
                      {/* Uniform gliding white/ice hover pill across ALL nav links */}
                      {isHovered && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 30 }}
                          className={`absolute inset-0 -z-10 rounded-full ${
                            isCondensed
                              ? "bg-[#eef3fa]"
                              : "bg-white shadow-[0_6px_18px_-4px_rgba(0,0,0,0.16)]"
                          }`}
                        />
                      )}
                      {active && !isHovered && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 520, damping: 36 }}
                          className={`absolute inset-0 -z-20 rounded-full ${
                            isCondensed ? "bg-[#eef3fa]" : "bg-white"
                          }`}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </motion.span>
                  </Link>
                );
              })}
            </motion.nav>

            {/* Invisible balancing spacer smoothly collapses to 0 so nav stays centered at hero & tight in capsule */}
            {isDesktop && (
              <motion.div
                style={{ width: spacerWidth }}
                className="shrink-0 overflow-hidden"
                aria-hidden="true"
              />
            )}
          </motion.div>

          {/* Right detached split capsule CTA */}
          <motion.div
            style={
              isDesktop
                ? {
                    padding: ctaPad,
                    borderRadius: capsuleRadius,
                    backgroundColor: capsuleBg,
                    borderColor: capsuleBorder,
                    boxShadow: capsuleShadow,
                    backdropFilter: capsuleBlur,
                    WebkitBackdropFilter: capsuleBlur,
                  }
                : undefined
            }
            className="shrink-0 border border-transparent will-change-[padding,border-radius,background-color]"
          >
            <LiquidMetalButton href="/booking" size="sm">
              <span>Book service</span>
            </LiquidMetalButton>
          </motion.div>
        </motion.div>
      </header>

      {/* Mobile bottom dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.14] bg-[#16181c]/88 p-1 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              aria-label={item.label}
              className="relative flex min-h-[42px] items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium"
            >
              {active && (
                <motion.span
                  layoutId="job-sheet-mobile-nav"
                  transition={{ type: "spring", stiffness: 520, damping: 38 }}
                  className="absolute inset-0 rounded-full bg-white"
                />
              )}
              <Icon
                className={`relative z-10 size-4 ${
                  active ? "text-[#111215]" : "text-white/75"
                }`}
                strokeWidth={1.8}
              />
              {active && (
                <span className="relative z-10 text-[#111215]">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
