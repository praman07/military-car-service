> **Superseded (2026-12-27).** Historical reference only. The canonical system is [`.agent-design/`](../../.agent-design/INDEX.md); do not follow this file where they differ.

# Motion Engineering Guidelines

## Tool Selection

| Tool | Use When | Avoid When |
| --- | --- | --- |
| **CSS transitions / keyframes** | Simple hover, focus, opacity, transform, or subtle state changes | Complex multi-step choreography or shared-element layout transitions |
| **Motion (`framer-motion`)** | React layout transitions (`layoutId`), gestures, mount/exit (`AnimatePresence`), spring physics | Trivial color/opacity hovers or heavy timeline scrubbing |
| **GSAP** | Complex timelines, ScrollTrigger storytelling, MorphSVG, SplitText | Simple dropdowns, buttons, or basic reveals |
| **Canvas / WebGL** | The experience genuinely centers on interactive 3D/shader visuals | Decorative background noise |

Do not mix multiple animation libraries on the same interaction surface.

## Motion Contract

Every meaningful animation should define:
- **Trigger** (load, click, hover, focus, scroll, state change)
- **Duration** (`150–250ms` UI feedback, `250–450ms` transitions, `450–700ms` hero/orchestrated moments)
- **Easing / Spring** (soft ease-out `cubic-bezier(.215,.61,.355,1)` for enters/exits; crisp springs for gliding indicators)
- **Properties** (compositor-first: `transform`, `opacity`, `clip-path`)
- **Blur budget** (keep animated `blur()` small `<= 6px`, brief, and scoped — never continuous on large surfaces)
- **Interruption** (user clicks mid-transition must smoothly reverse or redirect)
- **Reduced motion** (`<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)`)

## Hard Don'ts

- No permanent `will-change` declarations
- No `scroll` event listeners driving layout/paint every frame
- No animating `width`, `height`, `top`, `left`, `margin`, or `padding` on large containers
- No decorative scattered fade-and-slide-up entrances on every single card
- No blur as a substitute for a poorly conceived transition
