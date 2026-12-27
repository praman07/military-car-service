> **Superseded (2026-12-27).** Historical reference only. The canonical system is [`.agent-design/`](../../.agent-design/INDEX.md); do not follow this file where they differ.

# Repeatable Design Process

> Think before selecting skills. Think before designing. Think before writing code. Think before adding animation. Inspect the result before declaring completion.

## Step 1: Understand the Brief

Before opening a component file, clarify:
1. What is being built and who is the audience?
2. What is the primary action or business objective?
3. Is this a new project, a redesign, or a small component update?
4. Is the visual direction already established (`DESIGN.md`, tokens, reference URL)?
5. What hard constraints exist (framework, accessibility, mobile-first, no new dependencies)?

## Step 2: Inspect the Existing Codebase

Always read:
- Framework, package manager, dependencies, and routing
- Existing components, tokens (`globals.css` / Tailwind theme), and typography
- Existing motion patterns and reduced-motion handling
- Existing `DESIGN.md` or 21st design context

Never replace an existing design system without a clear reason.

## Step 3: Design Brief (for substantial pages & websites)

Write a compact brief covering:
1. Business & audience summary
2. Conversion / task objective
3. Reference research notes
4. Art direction (distinct point of view, not a generic SaaS template)
5. Layout & composition (include desktop + mobile structure)
6. Typography (families, scale, tracking, `tabular-nums`)
7. Color & surface hierarchy
8. Interaction model
9. Motion direction
10. Responsive strategy
11. Accessibility floor (contrast, keyboard, focus, `prefers-reduced-motion`)
12. Performance constraints

When direction is uncertain, explore **three meaningfully different directions** (varying composition, hierarchy, interaction, or storytelling — not just color swaps) before committing.

## Step 4: Build in Layers

1. Structure & semantic HTML first
2. Typography, spacing, and surface hierarchy
3. Interactive states (hover, active, focus-visible, empty, loading, error)
4. Deliberate motion & transitions
5. Media optimization & responsive polish

## Step 5: Browser Visual QA

A passing `npm run build` is **not** completion. Verify in a real browser across:
- Desktop, tablet, and mobile viewports
- Overflow, clipping, contrast, alignment, and image quality
- Hover, focus-visible, keyboard navigation, and active states
- Animation timing, scroll smoothness, and `prefers-reduced-motion`
