"use client";

import type { CSSProperties } from "react";

export type ProgressiveBlurProps = {
  direction?: "top" | "bottom" | "left" | "right";
  blurLayers?: number;
  blurIntensity?: number;
  className?: string;
  style?: CSSProperties;
};

const GRADIENT_ANGLES = {
  top: 0,
  right: 90,
  bottom: 180,
  left: 270,
};

/**
 * Stacked multi-plane progressive blur (reuno-ui pattern).
 * Renders overlapping masked backdrop-filter planes with exponential blur
 * so edges dissolve smoothly without a single hard clipping line.
 */
export function ProgressiveBlurLayer({
  direction = "bottom",
  blurLayers = 8,
  blurIntensity = 0.25,
  className = "",
  style,
}: ProgressiveBlurProps) {
  const layers = Math.max(blurLayers, 2);
  const segmentSize = 1 / (blurLayers + 1);
  const angle = GRADIENT_ANGLES[direction];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={style}
    >
      {Array.from({ length: layers }).map((_, index) => {
        const stops = [
          index * segmentSize,
          (index + 1) * segmentSize,
          (index + 2) * segmentSize,
          (index + 3) * segmentSize,
        ].map(
          (pos, posIndex) =>
            `rgba(255, 255, 255, ${posIndex === 1 || posIndex === 2 ? 1 : 0}) ${Math.min(100, pos * 100)}%`
        );
        const mask = `linear-gradient(${angle}deg, ${stops.join(", ")})`;
        const blur = (index * blurIntensity * 2 + blurIntensity).toFixed(2);

        return (
          <div
            key={index}
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage: mask,
              WebkitMaskImage: mask,
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
            }}
          />
        );
      })}
    </div>
  );
}
