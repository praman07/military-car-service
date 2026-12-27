"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function MorphSheet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 25%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Seamless edge-to-edge join — zero vertical gap revealing a background strip
  const y = useTransform(smooth, [0, 1], [0, 0]);
  const opacity = useTransform(smooth, [0, 0.5], [0.95, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className="relative z-30 w-full bg-[#f4f4f6]"
    >
      {children}
    </motion.div>
  );
}
