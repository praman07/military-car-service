# Stage 10 · Interaction and Motion Engineering

**Input:** brand motion identity (Stage 7), page compositions (Stage 9).
**Output:** `DESIGN.md` § Motion — personality, signature motion spec, micro-interaction table, reduced-motion behaviour, tool choice.
**Tools:** decision matrix in [`../registries/animation-tools.yaml`](../registries/animation-tools.yaml); skills via [`../orchestrator/skill-routing.md`](../orchestrator/skill-routing.md) § Stage 10.

## 1. Decide what moves (and what doesn't)

Motion earns its place by doing one of four jobs: **feedback** (your action registered), **continuity** (where something came from/went), **orientation** (where you are, what changed), **emphasis** (one signature moment per page). Anything else is decoration — cut it.

- One signature moment per page, maximum. Everything else is quiet.
- Response to user action is welcome; unprompted motion is rare.
- `data-dense` products: feedback and continuity only, ≤ 200 ms, no scroll effects.
- Never animate everything that enters the viewport.

## 2. Motion spec (one line per non-trivial motion)

```
Element · trigger · properties · duration · easing/spring · distance/scale · interruption · reduced-motion
Service row · hover (pointer) · background, icon x · 160ms · ease-out · 4px · reverses mid-way · colour only
Inspection readings · enters view once · counter + opacity · 600ms · cubic-bezier(.22,1,.36,1) · — · not repeatable · final values shown
```

Timing families (adjust to brand personality, then keep consistent):

| Use | Duration |
| --- | --- |
| Feedback (press, toggle, hover) | 100–200 ms |
| Small transitions (menus, popovers, tabs) | 180–280 ms |
| Larger transitions (dialogs, page/view change) | 250–450 ms |
| Signature / orchestrated moment | 450–900 ms, once |

Easing: ease-out for entrances, ease-in for exits, ease-in-out for moves on screen; springs for gestures and gliding indicators. Personality from Stage 7 sets the curve character (mechanical = crisp, no overshoot; playful = slight overshoot; luxurious = long, soft decel).

## 3. Choose the tool by need

Lightest tool that can express the interaction (full matrix in `animation-tools.yaml`):

1. CSS transitions/keyframes — hovers, focus, simple state changes, loops.
2. CSS scroll-driven animations / View Transitions API — simple scroll-linked reveals and progress; same-document or cross-document view changes (with fallbacks).
3. Motion (`motion/react`, formerly framer-motion) — React mount/exit, layout animations, shared elements, gestures. Already installed in this repo's `web/`.
4. GSAP + ScrollTrigger — multi-step timelines, pinned scroll storytelling, SVG morphs, SplitText. Only when 1–3 can't express it.
5. SVG/Canvas — drawn line animations, data visuals, generative 2D.
6. Three.js/WebGL/GLSL — only when the 3D gate in the creative doc passes.

Never two animation systems on the same surface. Don't migrate libraries unless asked.

## 4. Performance and accessibility rules

- Animate `transform`, `opacity`, `clip-path`; avoid layout properties; paint properties only on small elements.
- No scroll listeners driving per-frame work; use ScrollTrigger, IntersectionObserver or CSS scroll timelines.
- Animated `blur()` ≤ 6px, brief and local; no stacked `backdrop-filter` layers on scrolling content.
- `will-change` only during an active animation. Pause loops off-screen.
- Reduced motion: `@media (prefers-reduced-motion: reduce)` and `<MotionConfig reducedMotion="user">`. Replace movement with opacity or the end state; never remove information.
- All motion interruptible; never block input during a transition.
- WebGL: cap pixel ratio (≤ 2), pause when hidden, static fallback for low-power and reduced motion, not on the LCP path.

## 5. Verify

Record a short screen capture or step through states in the browser (QA doc), test with reduced motion on, run `fixing-motion-performance` on changed files.
