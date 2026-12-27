"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface ParallaxBlockProps {
  children: ReactNode;
  fromX?: number;
  fromY?: number;
  fromScale?: number;
  toY?: number;
  className?: string;
}

export function ParallaxBlock({
  children,
  fromX = 0,
  fromY = 48,
  fromScale = 0.96,
  toY = 0,
  className,
}: ParallaxBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 55%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const x = useTransform(smooth, [0, 1], [fromX, 0]);
  const y = useTransform(smooth, [0, 1], [fromY, toY]);
  const scale = useTransform(smooth, [0, 1], [fromScale, 1]);
  const opacity = useTransform(smooth, [0, 0.55], [0.6, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y, scale, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WorkshopParallax({
  media,
  content,
}: {
  media: ReactNode;
  content: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
  });

  const mediaY = useTransform(smooth, [0, 1], [44, -44]);
  const mediaScale = useTransform(smooth, [0, 0.5, 1], [0.93, 1, 0.98]);
  const textY = useTransform(smooth, [0, 1], [-28, 28]);

  return (
    <section
      ref={ref}
      className="mt-24 sm:mt-32 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
    >
      <motion.div style={{ y: mediaY, scale: mediaScale }}>{media}</motion.div>
      <motion.div style={{ y: textY }}>{content}</motion.div>
    </section>
  );
}
