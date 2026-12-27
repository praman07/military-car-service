"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface LiquidMetalButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  size?: "sm" | "md";
}

export function LiquidMetalButton({
  href,
  children,
  className = "",
  size = "md",
}: LiquidMetalButtonProps) {
  const pad =
    size === "sm"
      ? "h-10 px-5 text-[13.5px]"
      : "min-h-[50px] px-7 text-[14.5px]";

  return (
    <Link
      href={href}
      prefetch
      className={`group relative inline-flex rounded-full p-[2px] overflow-hidden shadow-[0_10px_22px_-8px_rgba(24,60,168,0.45),0_2px_6px_rgba(0,0,0,0.14)] transition-shadow duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b71f3] focus-visible:ring-offset-2 ${className}`}
    >
      {/* Luminous default silver-chrome liquid-metal border */}
      <span
        aria-hidden="true"
        className="lm-ring pointer-events-none absolute inset-[-120%]"
      />

      {/* Exact tactile cobalt inner gradient with shimmer sweep on hover (zero scale growth) */}
      <span
        className={`btn-shimmer relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] text-white ${pad}`}
        style={{
          background:
            "linear-gradient(180deg, #5f8ff7 0%, #3d72f2 50%, #2d5ee0 100%)",
          boxShadow:
            "inset 0 1.5px 0 rgba(255,255,255,0.68), inset 0 -1.5px 0 rgba(255,255,255,0.22), inset 0 0 0 1px rgba(24,62,175,0.55)",
        }}
      >
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </span>
    </Link>
  );
}
