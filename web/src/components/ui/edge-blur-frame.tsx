"use client";

import type { ReactNode } from "react";

type EdgeBlurProps = {
  /** Surface color the edges dissolve into (e.g. "#ffffff", "#f5f7fa"). */
  fadeColor?: string;
  /** Softness thickness as CSS value, e.g. "16%" or "44px". */
  depth?: string;
  /** Blur intensity along the blended border rim. */
  blurPx?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Optical 4-side progressive blur blend wrapper so photos dissolve softly into
 * their surrounding surface on top, bottom, left, and right edges with zero harsh rectangle.
 */
export function EdgeBlurBlend({
  fadeColor = "#ffffff",
  depth = "22%",
  blurPx = 14,
  className = "",
  children,
}: EdgeBlurProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}

      {/* Top blur + fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{
          height: depth,
          backdropFilter: `blur(${blurPx}px)`,
          WebkitBackdropFilter: `blur(${blurPx}px)`,
          maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
          background: `linear-gradient(to bottom, ${fadeColor} 0%, transparent 100%)`,
        }}
      />
      {/* Bottom blur + fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0"
        style={{
          height: depth,
          backdropFilter: `blur(${blurPx}px)`,
          WebkitBackdropFilter: `blur(${blurPx}px)`,
          maskImage: "linear-gradient(to top, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)",
          background: `linear-gradient(to top, ${fadeColor} 0%, transparent 100%)`,
        }}
      />
      {/* Left blur + fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0"
        style={{
          width: depth,
          backdropFilter: `blur(${blurPx}px)`,
          WebkitBackdropFilter: `blur(${blurPx}px)`,
          maskImage: "linear-gradient(to right, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, black 0%, transparent 100%)",
          background: `linear-gradient(to right, ${fadeColor} 0%, transparent 100%)`,
        }}
      />
      {/* Right blur + fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0"
        style={{
          width: depth,
          backdropFilter: `blur(${blurPx}px)`,
          WebkitBackdropFilter: `blur(${blurPx}px)`,
          maskImage: "linear-gradient(to left, black 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to left, black 0%, transparent 100%)",
          background: `linear-gradient(to left, ${fadeColor} 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}
