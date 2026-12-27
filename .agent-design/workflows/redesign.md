# Workflow: Redesign (T3)

1. **Audit what exists, read-only.** Screenshot every key route at 1440/768/390 ([`../quality/visual-qa.md`](../quality/visual-qa.md)). Run [skill:improve-ui] (design-evidence audit; writes `design-plans/`) **and** [skill:fixing-accessibility] (improve-ui ignores a11y unless asked) and [skill:fixing-motion-performance]. If there's no `DESIGN.md`, reconstruct one with [skill:create-design-md] so the current system is explicit.
2. **Keep / change list.** What works (brand equity, content, conversion paths, URLs/SEO) vs. what fails, each with evidence. Never discard working structure blindly.
3. **Research at medium depth** (Stages 1–3) focused on why the current site underperforms and what competitors now do — [`../intelligence/domain-and-user-research.md`](../intelligence/domain-and-user-research.md).
4. **Strategy** (Stage 4) — revise IA and conversion model only where the audit shows problems.
5. **Directions** (Stage 5–6): 2–3 directions that *evolve* the brand unless repositioning is the goal; rendered boards; checkpoint.
6. **Design system** — update `DESIGN.md` (log every change), then build per [`../intelligence/design-engineering.md`](../intelligence/design-engineering.md). Update tokens globally so no page keeps the old theme.
7. **QA every route and viewport**, compare before/after screenshots, run the critique lenses. For a PR the user asked for, [skill:21st] can attach before/after images.
