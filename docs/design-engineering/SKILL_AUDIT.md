> **Superseded (2026-12-27).** Historical reference only. The canonical system is [`.agent-design/`](../../.agent-design/INDEX.md); do not follow this file where they differ.

# Design Engineering Skill Audit

> Audited directly from installed `SKILL.md` files on 2026-12-27. No existing skills were deleted during this audit.

## 1. Installed Global Skills (`~/.gemini/config/skills/`)

| Skill Name | Source / Author | Lines | Responsibility | Unique Capabilities | Overlapping Capabilities | Security Assessment | Recommended Status | Reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ui-skills-root` | `ibelick/ui-skills` | 59 | Routing | Routes UI tasks to minimal `ui-skills` CLI context (MIT v1.0.0) | Overlaps lightly with new orchestrator | Safe (read-only routing) | Retain | Lightweight official router for `npx ui-skills` |
| `baseline-ui` | `ibelick/ui-skills` | 85 | Implementation / Polish | Fast anti-slop cleanup (spacing, hierarchy, typography, Tailwind/Motion defaults) | Overlaps with `better-ui`, `frontend-design` | Safe (instructions only) | Retain (Secondary) | Useful for quick cleanup passes on existing code |
| `improve-ui` | `ibelick/ui-skills` | 116 | Audit / Planning | Strictly read-only product-surface audit that writes self-contained plans | Overlaps with `better-interface` | Safe (read-only) | Retain | Strong discipline against unsupported findings |
| `create-design-md` | `ibelick/ui-skills` | 254 | Discovery / Documentation | Reconstructs `DESIGN.md` tokens and guidance from repo/site evidence | Unique | Safe (read-only analysis) | Retain | Essential persistent design context for agents |
| `fixing-accessibility` | `ibelick/ui-skills` | 136 | Audit / Fix | HTML/ARIA, keyboard nav, focus rings, contrast, form errors | Overlaps with `better-accessibility` | Safe | Retain | Practical WCAG fix checklist |
| `fixing-metadata` | `ibelick/ui-skills` | 112 | Audit / Fix | Page titles, Open Graph, Twitter cards, canonical URLs, JSON-LD (v1.0.1) | Unique | Safe | Retain | Only SEO/metadata skill installed |
| `fixing-motion-performance` | `ibelick/ui-skills` | 151 | Audit / Fix | Layout thrashing, compositor props, scroll-linked motion, blur/filter budgets | Overlaps with `improve-animations` | Safe | Retain | Concrete 9-category performance checklist |
| `extract-taste` | Local / 21st ecosystem | 218 | Discovery / Exploration | Converts reference URL/image/video into live HTML taste canvas | Complements `21st` | Safe (local Playwright script) | Retain | High-value reference-to-code workflow |
| `refine-taste` | Local / 21st ecosystem | 104 | Iteration | Versioned taste-canvas refinement (`v1 → v2 → …`) with live feedback server | Pairs with `extract-taste` | Safe (localhost only) | Retain | Keeps taste iterations traceable |
| `find-references` | Local / 21st ecosystem | 116 | Discovery | Collects visual references and linked moodboards on a canvas | Complements `21st find` | Safe | Retain | Useful when visual direction is undecided |
| `create-canvas` | Local / 21st ecosystem | 162 | Exploration | Freeform live canvas for comparing and iterating concepts | Pairs with `21st` | Safe | Optional | Overlap with 21st hosted canvas |
| `component-canvas` | Local / 21st ecosystem | 123 | Exploration | Pan/zoom canvas wrapping existing UI components & variants | Unique | Safe | Optional | Helpful for component libraries |
| `device-frames` | Local / 21st ecosystem | 228 | Showcase / Media | Places screenshots/recordings/UI inside phone, laptop, browser frames | Unique | Safe | Optional | Useful for launch visuals, not daily UI coding |
| `photographing-software` | Local / 21st ecosystem | 259 | Showcase / Media | Photographic shots of software on real devices | Unique | Safe | Optional | Marketing asset generation only |
| `filming-software` | Local / 21st ecosystem | 172 | Showcase / Media | Renders product launch films frame-by-frame to MP4 | Unique | Safe | Optional | Launch video production only |
| `session-reels` | Local / 21st ecosystem | 87 | Showcase / Recap | Turns past coding sessions into swipeable visual reels | Unique | Safe | Optional | Recap/demo tool, outside core UI workflow |

## 2. Installed Plugin Skills (`~/.config/21st/plugin/plugins/21st/skills/`)

| Skill Name | Source / Author | Lines | Responsibility | Unique Capabilities | Overlapping Capabilities | Security Assessment | Recommended Status | Reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `21st` | `21st-dev` plugin (`v2.0.8` CLI) | 89 | Discovery / Canvas / Check | Hosted 21st.dev canvases, `taste recall`, `find`, `21st check`, PR before/after | Lightly overlaps with local `create-canvas` | Safe (official signed CLI) | Retain (Primary) | Do **not** install duplicate copies from npm/GitHub |

## 3. Built-In System Skills

| Skill Name | Source | Responsibility | Recommended Status |
| --- | --- | --- | --- |
| `agy-customizations` | Antigravity | Customizations, skills, rules, MCP guide | Retain (System) |
| `antigravity-guide` | Antigravity | Antigravity product, models, CLI docs | Retain (System) |
| `conversations` | Antigravity | Local conversation HTTP+JSON API | Retain (System) |
| `run-workflow` | Antigravity | Dynamic Python workflow orchestration | Retain (System) |

## 4. On-Demand Upstream Skills (via `npx ui-skills get <owner/skill>`)

| Skill | Upstream | Status | Security | Notes |
| --- | --- | --- | --- | --- |
| `better-ui`, `better-motion`, `better-typography`, `better-colors`, `better-layout`, `better-accessibility`, `better-writing`, `better-interface`, `interface-review` | `jakubkrehel/skills` | Recommended to install | Unaudited locally — inspect before installing | Core precision craft layer |
| `improve-animations` | `emilkowalski/skills` | Available via `ui-skills` | Safe (read-only advisor) | Emil Kowalski motion audit & planning |
| `frontend-design` | `anthropics/skills` | Available via `ui-skills` | Safe (guidelines only) | Strong anti-generic visual direction |
| `gsap-*` skills | `greensock/gsap-skills` | Optional (motion-heavy projects) | Inspect upstream before install | Only load when GSAP is genuinely needed |
| `impeccable` | `pbakaus/impeccable` | Available via `ui-skills` | Optional | Overlaps heavily with `frontend-design` + `better-ui` |
| `design-taste-frontend` | `Leonxlnx/taste-skill` | **BLOCKED — DO NOT INSTALL** | **Critical** (skills.sh audit: malware flags in `library/sites.json`, blacklisted URLs, indirect prompt injection) | Never bypass this audit flag |
