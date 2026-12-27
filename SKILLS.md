> **Superseded (2026-12-27).** Historical inventory. The verified skill registry is [`.agent-design/registries/skills.yaml`](.agent-design/registries/skills.yaml) — it corrects statuses here (e.g. the `better-*` skills are available on demand via `npx -y ui-skills get`, and the "Installed Globally" skills live in Antigravity's folder, which Claude Code does not auto-load).

# Installed & Available Skills

A complete directory of skills available in this workspace, who created them, and where to find them.

## 1. Installed Globally (`~/.gemini/config/skills/`)

### UI Skills (`ibelick/ui-skills`)
| Skill | Owner | Link | Purpose |
| --- | --- | --- | --- |
| `ui-skills-root` | `ibelick` | https://github.com/ibelick/ui-skills | Routes UI requests to the smallest useful set of skills |
| `baseline-ui` | `ibelick` | https://github.com/ibelick/ui-skills | Fixes spacing, hierarchy, typography, and layout slop |
| `improve-ui` | `ibelick` | https://github.com/ibelick/ui-skills | Read-only UI audit against design evidence with plans |
| `create-design-md` | `ibelick` | https://github.com/ibelick/ui-skills | Documents design tokens and visual language in `DESIGN.md` |
| `fixing-accessibility` | `ibelick` | https://github.com/ibelick/ui-skills | Audits ARIA labels, keyboard nav, focus, and contrast |
| `fixing-metadata` | `ibelick` | https://github.com/ibelick/ui-skills | Audits page titles, Open Graph, Twitter cards, and SEO tags |
| `fixing-motion-performance` | `ibelick` | https://github.com/ibelick/ui-skills | Audits animation performance, compositor props, and blur/scroll jank |

### Design, Taste, Canvas & Media Skills
| Skill | Owner / Source | Link | Purpose |
| --- | --- | --- | --- |
| `extract-taste` | Local / 21st ecosystem | https://21st.dev | Turns a visual reference into a live taste canvas |
| `refine-taste` | Local / 21st ecosystem | https://21st.dev | Refines a taste canvas version by version (`v1 → v2 → …`) |
| `find-references` | Local / 21st ecosystem | https://21st.dev | Finds visual references and moodboards on a canvas |
| `create-canvas` | Local / 21st ecosystem | https://21st.dev | Builds a freeform canvas to explore and compare ideas |
| `component-canvas` | Local / 21st ecosystem | https://21st.dev | Interactive pan/zoom canvas for UI components and variants |
| `device-frames` | Local / 21st ecosystem | https://21st.dev | Places UI/media inside device frames (phone, laptop, browser) |
| `photographing-software` | Local / 21st ecosystem | https://21st.dev | Generates photographic shots of software on real devices |
| `filming-software` | Local / 21st ecosystem | https://21st.dev | Renders product films of software to MP4 |
| `session-reels` | Local / 21st ecosystem | https://21st.dev | Turns past coding sessions into swipeable visual reels |

## 2. 21st Plugin Skill (`~/.config/21st/plugin/plugins/21st/skills/`)

| Skill | Owner | Link | Purpose |
| --- | --- | --- | --- |
| `21st` | `21st-dev` | https://21st.dev | Publishes canvases, recalls Taste, searches UI references, runs `21st check` |

## 3. On-Demand Skills via `npx ui-skills get <slug>`

These skills are accessible directly through the `ui-skills` CLI (`npx.cmd -y ui-skills get <owner/skill>`):

| Skill | Owner | Link | Purpose |
| --- | --- | --- | --- |
| `better-ui` | `jakubkrehel` | https://github.com/jakubkrehel/better-ui | Exact values for radii, optical alignment, shadows, image outlines, and icons |
| `improve-animations` | `emilkowalski` | https://aiforui.dev/skills/improve-animations | Senior motion audit and implementation plans based on Emil Kowalski's philosophy |
| `frontend-design` | `anthropics` | https://github.com/anthropics/skills | Distinctive, non-templated visual direction, typography, and copywriting |
| `improve-react` | `millionco` | https://github.com/millionco | Surveys React codebases with React Doctor findings and plans fixes |
| `improve` | `shadcn` | https://github.com/shadcn | General codebase audit and self-contained implementation plans |
| `design-lab` | `0xdesign` | https://github.com/0xdesign | Interactive design exploration workflow and variants |
| `ui-ux-pro-max` | `nextlevelbuilder` | https://github.com/nextlevelbuilder | Comprehensive UI/UX styles, palettes, and stack patterns |
| `interface-design` | `Dammyjay93` | https://github.com/Dammyjay93 | Dashboards, admin panels, and SaaS interface craft |
| `impeccable` | `pbakaus` | https://github.com/pbakaus | Production-grade, anti-generic frontend design craft |
| `bencium-innovative-ux-designer` | `bencium` | https://github.com/bencium | Distinctive UX/UI design direction |
| `interaction-design` | `wshobson` | https://github.com/wshobson | Micro-interactions, motion transitions, and feedback patterns |
| `frontend-ui-engineering` | `addyosmani` | https://github.com/addyosmani | Component architecture, responsiveness, and accessibility engineering |

> **Blocked / Not Installed:** `Leonxlnx/taste-skill` (`design-taste-frontend`) was blocked by the `skills` CLI security audit due to a **Critical** malware/prompt-injection finding on https://skills.sh/Leonxlnx/taste-skill/design-taste-frontend.

## 4. Built-In Antigravity System Skills

| Skill | Owner | Purpose |
| --- | --- | --- |
| `agy-customizations` | Antigravity | Guide to customizations, skills, rules, plugins, hooks, and MCP servers |
| `antigravity-guide` | Antigravity | Guide to Antigravity features, models, plans, and CLI |
| `conversations` | Antigravity | Programmatic management of local Antigravity conversations |
| `run-workflow` | Antigravity | Writing and running dynamic Python orchestration workflows |
