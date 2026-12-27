> **Superseded (2026-12-27).** Historical reference only. The canonical system is [`.agent-design/`](../../.agent-design/INDEX.md); do not follow this file where they differ.

# Workflow: Component Development

1. Inspect existing component primitives and design tokens first.
2. Load only `better-ui` + `fixing-accessibility` (plus `better-motion` if animated).
3. Reuse project primitives; preserve semantic HTML and keyboard behavior.
4. Cover default, hover, active, `focus-visible`, disabled, loading, and error states.
5. Verify spacing, concentric radii, contrast, and responsive wrapping.
