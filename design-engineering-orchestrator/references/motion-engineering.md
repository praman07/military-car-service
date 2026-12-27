> **Superseded (2026-12-27).** Historical reference only. The canonical system is [`.agent-design/`](../../.agent-design/INDEX.md); do not follow this file where they differ.

# Motion Engineering Reference

- Use **CSS** for simple hover, focus, opacity, and transform transitions.
- Use **Motion (`framer-motion`)** for React layout transitions (`layoutId`), gestures, and mount/exit (`AnimatePresence`).
- Use **GSAP** only for complex timelines, ScrollTrigger choreography, MorphSVG, or SplitText.
- Animate compositor properties first (`transform`, `opacity`, `clip-path`).
- Keep animated `blur()` small (`<= 6px`), brief, and scoped — never continuous on large surfaces.
- Always honor reduced-motion preferences (`<MotionConfig reducedMotion="user">` and `@media (prefers-reduced-motion: reduce)`).
- Never use permanent `will-change` declarations.
