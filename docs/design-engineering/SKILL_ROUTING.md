> **Superseded (2026-12-27).** Historical reference only. The canonical system is [`.agent-design/`](../../.agent-design/INDEX.md); do not follow this file where they differ.

# Skill Routing Matrix

> Use the smallest set of skills that solves the task. Never load every frontend skill for a single change.

## Precedence Order (Conflict Resolution)

1. System and security requirements
2. Explicit user instructions
3. Existing product requirements and architecture
4. Project `DESIGN.md` and established design tokens
5. Relevant specialist skill instructions
6. General design recommendations

If two skills conflict, choose the option that best serves the project context and document the trade-off briefly.

## Task-Based Routing Table

| Task Type | Load These Skills | Skip These |
| --- | --- | --- |
| **New website (direction unknown)** | `frontend-design`, `find-references` / `21st`, `extract-taste`, `better-layout` | `fixing-metadata` (until shipping), `session-reels`, `filming-software` |
| **New page in established system** | Read `DESIGN.md` + tokens, `better-ui`, `better-typography`, `fixing-accessibility` | `find-references`, `extract-taste`, `create-canvas` |
| **Redesign / anti-slop overhaul** | `improve-ui` (audit first), `frontend-design`, `better-ui`, `better-colors` | `device-frames`, `photographing-software` |
| **Small component / control** | `better-ui`, `fixing-accessibility` | Full discovery workflow, `create-design-md`, GSAP |
| **Motion-heavy experience** | `better-motion`, `improve-animations`, GSAP skill (only if GSAP is used), `fixing-motion-performance` | Unrelated media/SEO skills |
| **Responsive / layout bug** | `better-layout`, `fixing-accessibility`, browser viewport check | `extract-taste`, `frontend-design` |
| **Design / code audit** | `improve-ui`, `fixing-accessibility`, `fixing-motion-performance`, `fixing-metadata` | Implementation-heavy discovery skills |
| **Design system documentation** | `create-design-md`, `21st` | `filming-software`, `session-reels` |
| **Launch visuals / product film** | `device-frames`, `photographing-software`, `filming-software` | `improve-ui`, `fixing-metadata` |

## Example Routing Decisions

- **"Fix the spacing and focus ring on this button."** → Load `better-ui` + `fixing-accessibility` only.
- **"Design a distinctive landing page for a boutique architecture firm."** → Load `frontend-design` + `find-references` + `extract-taste`, create a brief with 3 directions, build, then verify with browser screenshots + `fixing-motion-performance`.
- **"The dropdown feels sluggish and stutters on scroll."** → Load `improve-animations` + `fixing-motion-performance` only.
