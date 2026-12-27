# Stage 9 · Layout Architecture and Design System

**Input:** `02-strategy.md` (sitemap, page section sequences), `03-directions.md` (winning direction + brand system), `04-art-direction.md`.
**Output:** `DESIGN.md` at the app root (implementation contract) and `design/<slug>/05-architecture.md` (page compositions).
**Skills:** `better-layout`, `better-ui`, `better-typography`, `better-colors`; `create-design-md` only for documenting an *existing* product. See [`../orchestrator/skill-routing.md`](../orchestrator/skill-routing.md).

## 1. Composition before components

For each key page, start from the section sequence in `02-strategy.md` and decide composition per section:

1. **Role in the page rhythm** — opener, proof, explanation, comparison, ask, reassurance. Alternate density and scale so the page breathes; consecutive sections should differ in at least one of: scale, alignment, density, ground.
2. **Layout pattern chosen for the content**, not habit. Ask: is this content a sequence (→ timeline/steps), a set of peers (→ grid), a comparison (→ table/matrix), a story (→ editorial column with images), a single claim (→ large type, whitespace)? Cards, bento grids, carousels and split heroes are allowed only when the content is genuinely that shape.
3. **Focal point and reading path** — what the eye hits first, second, third. One focal point per viewport.
4. **Mobile composition** — designed, not collapsed: what is re-ordered, what is hidden behind disclosure, what becomes horizontal scroll, where the CTA lives (thumb zone).

Write each as an ASCII wireframe + one sentence in `05-architecture.md` for desktop and mobile. Compare alternatives for the hero and one other key section; keep the reason for the pick.

## 2. Grid and spacing

- **Grid:** columns, gutters and margins per breakpoint (e.g. 12/24/max(5vw, 24px) desktop; 4/16/20 mobile). Define a content measure for reading (≤ 70ch body) separate from the layout width.
- **Spacing scale:** one base unit (4 or 8 px) and a named scale; section spacing as a separate, larger scale. Internal spacing < external spacing (grouping by proximity).
- **Breakpoints:** chosen where *this* layout breaks (test at 360, 390, 768, 1024, 1280, 1440, 1920). Prefer container queries for components that live in different widths. Use fluid type/space (`clamp`) between anchors.

## 3. Typography system

- Scale with a stated ratio or explicit steps; each step has a role (display, h1–h3, body, small, label, data).
- Per role: family, weight, size (fluid range), line-height, tracking, case, numeral style (`tabular-nums` for data and prices).
- Rules: headings `text-wrap: balance`, body `text-wrap: pretty`; max measure; minimum body size 16px on mobile; tracking tightens as size grows.

## 4. Tokens

Name by **role**, never by value: `--color-ground`, `--color-ink`, `--color-ink-muted`, `--color-line`, `--color-accent`, `--color-accent-ink`, `--color-danger`…; `--space-*`, `--radius-*`, `--shadow-*`, `--font-*`, `--text-*`, `--ease-*`, `--duration-*`, `--z-*` (fixed scale). Express colours in OKLCH with sRGB fallbacks only if needed. Map tokens into the stack's mechanism (Tailwind v4 `@theme`, CSS variables, etc.) — inspect the project first.

## 5. Component relationships

List the components the pages need, which are primitives (button, input, link, disclosure, dialog), which are compositions (service row, package comparison, booking step), and the states each must support. Note which existing project components are reused and which need sourcing (Stage 11 discovery).

## 6. `DESIGN.md` template (greenfield or extended)

```markdown
# DESIGN.md — <product>
Status: approved <date> · Direction: <name> · Decision log: design/<slug>/decisions.md

## Intent
One paragraph: strategic idea, audience, what the design must make people feel and do.

## Principles
3–5 experience principles, each with what it rules out.

## Tokens
Colour (role → OKLCH → contrast notes) · Type (role → family/weight/size/leading/tracking) ·
Space · Radius · Shadow/elevation · Motion (durations, easings) · Z-index · Breakpoints.

## Layout
Grid per breakpoint · content measure · section rhythm rules · mobile rules.

## Components
Each: purpose · anatomy · variants · states (hover, active, focus-visible, disabled, loading, error, empty) · do/don't.

## Imagery & graphics
Image treatment, crops/aspect ratios, illustration/graphic language, icon set and sizes, asset provenance.

## Motion
Motion personality · signature motion spec · micro-interaction table · reduced-motion behaviour · tool choice.

## Voice
Tone rules, vocabulary, CTA verbs, number/price formatting.

## Accessibility & performance budgets
Contrast floor · focus style · target sizes (≥ 24px, primary ≥ 44px) · LCP/CLS/INP budgets · font and JS budgets.

## Exceptions
Deliberate rule breaks and why (so audits don't "fix" them).
```

Keep it implementable: exact values, no adjectives without numbers. When the project already has a `DESIGN.md`, extend it and log changes; never silently replace it.

**Exit gate:** a different engineer could build any page from `DESIGN.md` + `05-architecture.md` without asking a design question.
