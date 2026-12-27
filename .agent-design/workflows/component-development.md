# Workflow: Component or Polish Request (T1)

No research, no directions. Fast, exact, verified.

1. **Read** the component, its tokens, `DESIGN.md` (if any), sibling components and the icon library. The existing system governs.
2. **Specify** anatomy, variants, states (default, hover, active, focus-visible, disabled, loading, error, empty), keyboard model, responsive behaviour, motion (if any) in a few lines.
3. **Load at most two skills:** [skill:better-ui] for exact craft values and [skill:fixing-accessibility]; add [skill:better-motion] only if it animates, or [skill:baseline-ui] for a quick deslop of unowned code.
4. **Reuse before sourcing.** If a new primitive is needed, use the discovery procedure in [`../intelligence/design-engineering.md`](../intelligence/design-engineering.md) §3 ([skill:21st] `find` type `component` first).
5. **Implement** with project tokens; check concentric radii, optical alignment, target size, contrast, wrapping.
6. **Verify:** [skill:21st] check on the file, one screenshot at 1440 and 390 of a page using it, keyboard pass. Escalate to T2 if the fix reveals a missing system (say why).
