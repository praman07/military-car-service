# Stage 11 · Design Engineering and Implementation

**Starts only when:** `DESIGN.md` and the page compositions exist (T2+), or the component and its tokens are understood (T1).
**Output:** working code that matches the design contract, plus notes for QA.

## 1. Inspect before writing

- Framework and version, router, rendering model, styling system (Tailwind version, CSS modules, tokens), component primitives in use, icon library, animation libraries already installed, lint/type setup.
- Read framework docs that ship with the project when its instructions say so (e.g. this repo's `web/AGENTS.md`: Next.js here has breaking changes — read `node_modules/next/dist/docs/` before writing code).
- Identify the existing owner for each thing you will touch (tokens file, layout, shared components). Extend owners; don't fork them.

## 2. Build order (layers)

1. **Tokens** into the styling system (from `DESIGN.md`), fonts loaded with the framework's font mechanism (subset, `swap`, preload only the display face if it's above the fold).
2. **Semantic structure**: landmarks, headings in order, lists, buttons vs. links, forms with labels. Works without CSS and without JS where practical.
3. **Layout and typography** per breakpoint, mobile composition included, using the grid and scale.
4. **Components and states**: default, hover (pointer only: `@media (hover:hover)`), active, `focus-visible`, disabled, loading, error, empty.
5. **Content and imagery**: real copy, `[confirm]` markers for client facts, images with dimensions, `alt`, responsive `sizes`, modern formats, LCP image prioritised, nothing lazy above the fold.
6. **Motion** per the motion spec, last, with reduced-motion handled.
7. **Metadata** (`fixing-metadata`) and final pass.

## 3. Component discovery and adaptation

Components serve the design; the design is never chosen to fit a component.

1. **Specify first:** write what the component must do (anatomy, states, keyboard model, responsive behaviour, motion) from `DESIGN.md`.
2. **Check the project** for an existing primitive or composition. Reuse beats import.
3. **Search** in this order: 21st `find` (type `component`) → sources in [`../registries/component-sources.yaml`](../registries/component-sources.yaml) whose `best_for` matches → primitive libraries (Base UI / Radix / React Aria) for behaviour-heavy parts.
4. **Inspect the candidate's code** (fetch it; do not install blind): dependencies and their weight, primitive system (don't mix two on one surface), accessibility (roles, focus management, keyboard), responsive behaviour, SSR/RSC compatibility with the project, licence, maintenance.
5. **Decide:** adopt the behaviour, discard the styling. Re-skin with project tokens; remove effects not in the design; match radii, type and motion to `DESIGN.md`.
6. **Record** source, licence and changes in a code comment or the decision log.

Reject when: it adds a second primitive system, a heavy dependency for a small effect, inaccessible custom widgets, or a visual style that contradicts the direction.

## 4. Engineering rules

- No new dependency without a reason that CSS or the existing stack can't satisfy; prefer CSS for hover, transitions and simple reveals.
- Server-render by default; client components only where interaction needs them; keep interactive islands small.
- Avoid unnecessary re-renders: state lives where it's used; no effects for derived values; memoise only measured hot spots.
- Animations: compositor properties only; no scroll listeners driving layout; cleanup on unmount.
- No layout shift: dimensions on media, font metric overrides or `size-adjust` where fallback shift is visible.
- Accessibility floor: contrast per tokens, visible focus, targets ≥ 24px (primary ≥ 44px), labels, error messages tied to inputs, `prefers-reduced-motion`, no keyboard traps, skip link on multi-section pages.
- Run lint, typecheck and build. A green build starts QA; it does not end it.

## 5. Hand-off to QA

List routes, key interactions to test, known limitations and `[confirm]` placeholders. Then run [`../quality/visual-qa.md`](../quality/visual-qa.md).
