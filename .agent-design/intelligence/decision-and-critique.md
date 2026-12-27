# Decision Records and Independent Critique

## 1. Decision log — `design/<slug>/decisions.md`

Log every decision that would be expensive to reverse or that a reviewer might question: direction choice, type and colour system, IA model, conversion model, layout patterns for key sections, motion tool, component source, any rule break.

```
## D-04 · Typography: Archivo (variable width) + IBM Plex Mono
Decision: Condensed grotesk for display, mono for readings and data only.
Because: Direction A "measured quality" (03-directions §A); readings are the proof device (R: 01-research, decision factor #1 "proof of quality").
Alternatives: Inter + JetBrains Mono (rejected: generic default); serif display (rejected: reads as atelier, that's Direction B).
Trade-offs: Condensed display limits long headlines on mobile → max 6 words, tested at 390px.
Validate by: board render + 390px QA screenshot.
Status: accepted · date
```

Separate **defects** (broken, inaccessible, unclear) from **deliberate choices** (logged decisions). Critique may challenge a decision, but must name the decision ID and argue with evidence; it may not "fix" it silently.

## 2. Seven review lenses

Run at the end of Stage 5 (on direction boards) and Stage 12 (on rendered screenshots). If subagents are available and the project is T4, run each lens (or groups of lenses) as an independent subagent given only the artifacts, not the build conversation. Otherwise run them sequentially and say so.

| Lens | Asks | Evidence it must cite |
| --- | --- | --- |
| 1. Domain & business strategist | Does this sell the real offer to the real market? Is the primary action right for the business model? | `01-research`, `02-strategy`, the page |
| 2. UX researcher | Are the top objections answered before the ask? Is the journey short? Is anything confusing for the decision model? | Journey map vs. screenshots |
| 3. Product designer | IA, navigation, CTAs, forms, states, content hierarchy | Screenshots, flows |
| 4. Creative director | Distinctive? Coherent? Memorable signature? Any AI defaults? Would a competitor's logo fit? | Boards, screenshots, `visual-taste.md` checklist |
| 5. Art director | Type, colour, image, spacing, materials consistent with `DESIGN.md`? Image quality and authenticity? | Screenshots at 3 viewports |
| 6. Principal design engineer | Faithful to spec, responsive, maintainable, no needless deps or re-renders, motion implementation | Code, build output, screenshots |
| 7. Accessibility & performance | Contrast, keyboard, focus, semantics, reduced motion, LCP/CLS/INP risks, bundle | Audit outputs, screenshots, code |

## 3. Scoring rubric (per lens, 1–5)

| Score | Meaning |
| --- | --- |
| 1 | Broken or contradicts the strategy |
| 2 | Works but generic or with significant defects |
| 3 | Competent, clear, no major defects; not distinctive |
| 4 | Strong, coherent and distinctive; minor issues only |
| 5 | Exceptional; would hold up against the best in the category. **Requires** cited evidence and a lens that ran independently or a named comparison to category leaders |

Caps: any open High defect caps the affected lens at 2. A missing artifact caps its lens at 2 (e.g. no screenshots → lenses 5–7 ≤ 2). Self-reported "looks great" is not evidence.

## 4. Finding format

```
[Severity] Lens · Area — Defect → Impact → Correction → Verification (✓/✗ + evidence)
[High] UX · Booking — price appears only after 3 form steps → high-ticket anxiety, abandonment risk (R: objection "being overcharged") → show "from £" ranges per package above the form → 390px screenshot shows ranges above fold ✓
```

Never make random tweaks. Each change traces to a finding; each finding is re-checked after the change.

## 5. Stop rule

Iterate until: no High findings, all lenses ≥ 3 with evidence, and the creative director lens ≥ 4 for T3/T4 — or until the remaining gap needs inputs only the client can supply (real photography, real prices), which is reported, not faked.
