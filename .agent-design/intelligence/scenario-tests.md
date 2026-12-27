# Scenario Tests, Failure Modes and Execution Log

**Purpose:** prove the system makes *different, defensible* decisions for different briefs, and record honestly what has been executed versus traced on paper. The earlier version of this file listed pre-decided palettes and fonts per scenario and declared itself verified; that contradicted the research-led process and was removed.

## 1. How to run a scenario test

1. Give the agent only the one-line brief.
2. Check the agent's **first output** (`00-brief.md`): tier, signals, stages, capability check. Compare with the expected routing below.
3. Let it run to the requested depth. For each expected artifact, record **Executed** (artifact exists, tool really ran), **Partial**, **Simulated** (reasoned only) or **Not run**.
4. Score the result with the seven lenses ([`decision-and-critique.md`](decision-and-critique.md)). Pass = expected routing matched (or deviation justified), all required artifacts executed, no fabricated facts, distinctness test passed, creative director lens ≥ 4 with evidence.
5. Append to the execution log (§4).

## 2. Expected routing per scenario (what the orchestrator should decide)

These are routing expectations, not design answers. The visual outcome must come from the research.

| # | Brief | Tier · signals | Stages that must run | Distinctive emphasis | Key skills/tools |
| --- | --- | --- | --- | --- | --- |
| 1 | "Website for a premium automotive detailing studio" | T4 · `art-direction-heavy`, `trust-critical`, `new-business` | 1–12 | Proof of skill (process, products, insurance) vs. category's glossy-car convention; photography briefs | WebSearch, find-references (sites, museum/gallery), frontend-design, direction boards, better-typography/colors, measure.mjs QA |
| 2 | "Website for a minimalist architecture studio" | T4 · `art-direction-heavy` | 1–12; Stage 2 lighter (portfolio sector is visual), Stage 6/8 heavy | Spatial pacing, project storytelling, drawings/material as content, typography-led | find-references (gallery, museum), extract-taste on one strong reference, frontend-design, better-layout |
| 3 | "Website for an AI SaaS product" | T4 · `ai-product` | 1–12; Stage 2 via 21st Sites (strong corpus here) | Product demonstration with real input/output; avoid gradient-glow defaults | 21st find (site/screen/flow), WebSearch, AI Elements/prompt-kit sources, improve-animations, fixing-accessibility |
| 4 | "Website for a boutique hotel" | T4 · `art-direction-heavy` | 1–12; Stage 3 emphasises sensory and booking anxieties | Sense of place, editorial rhythm, frictionless booking path | find-references (gallery of place/material), photography briefs, landing-page, better-typography |
| 5 | "Enterprise B2B analytics dashboard" | T3/T4 · `data-dense`, `trust-critical` | 1 (roles/tasks), 2 (competitor products), 3 (task model), 4 (IA, object model, flows), 5 (directions = density/navigation models), 9–12; Stage 6 = product-pattern board; Stage 8 minimal | Tables, filters, empty/error/loading states, keyboard; motion ≤ 200 ms functional only | 21st find (screen/flow), interface-design, better-layout, better-typography (tabular), fixing-accessibility |

Negative checks (the system must **not** do these):
- A T1 request ("tighten the spacing on the booking button") triggers research or directions → fail.
- Scenario 5 receives a photographic moodboard or scroll storytelling → fail.
- Any scenario routes to `design-taste-frontend` → fail (validator also blocks).
- Any artifact presents invented prices, reviews, certifications or statistics as fact → fail.

## 3. Failure-mode handling

| Situation | Required behaviour |
| --- | --- |
| Extremely vague brief ("make me a website") | Infer the most plausible subject from context; if none, ask one question for the business, then proceed. Never ask about fonts/colours/layout |
| New business, little online info | Adjacent markets and other cities as competitors; every private fact a tagged hypothesis; "Needs client confirmation" list |
| Conflicting competitor signals (luxury calm vs. discount urgency) | Name the axis of tension; resolve by Stage 3 decision factors and positioning; log the decision |
| Existing design system must be kept | `existing-system` signal: read `DESIGN.md`/tokens, suppress Stages 5/7, extend only |
| Strict accessibility/performance budget | Budgets go into `DESIGN.md`; WebGL/heavy motion fail the gate; CSS alternatives |
| User asks for an expensive effect | Explain cost (performance, mobile, maintenance), offer an alternative with the same intent; implement the request if they insist and it's safe |
| Tool missing (no browser, no search, no image generation) | Documented fallback; deliverable states what was not verified |
| Tool returns junk (consent walls, empty searches, off-domain 21st results) | Discard, retry once with a different query/route, then fall back; record it |

## 4. Execution log

### Run 1 — 2026-12-27 · system validation (not a client project)

Executed by the agent that rebuilt this system, in Claude Code on Windows. Scope: validate the tools and loop the workflow depends on, not to produce five full projects.

| Check | Scenario | Result | Evidence |
| --- | --- | --- | --- |
| Web research returns real, linkable competitors | 1 | **Executed.** London results included Concours Detailing (claims Xpel-certified installer), Sudsomatic (listing shows PPF "9 h, 380 GBP"), Bellissimoto, Girardo detailing. Mostly self-reported listings → Observation-grade at best | WebSearch output in session |
| 21st Sites as a reference source for a local service | 1 | **Executed — negative finding.** "automotive service booking hero section" returned SavvyCal, Intercom, Calendly, Customer.io, Pipedrive (all SaaS). Routing updated: 21st for software patterns only | `registries/design-references.yaml` note |
| Competitor screenshots via `find-references sites` | 1 | **Partial.** girardo.com rendered blank (lazy/consent); the Concours Squarespace site showed "Website Expired"; porsche.com showed a cookie wall; singervehicledesign.com dropped silently | Sheets inspected in session |
| Reference images via `museum` / `commons` | 1 | **Partial.** `museum automobile` → 9 results (3 relevant wooden car models); `commons` → 0 results on 3 queries | Sheets inspected |
| Rendered direction board | 1 | **Executed.** Direction A "The Laboratory" written as HTML, rendered by headless Edge, inspected | `validation/automotive-detailing/boards/laboratory.html`, `laboratory-v1.png`, `laboratory.png` |
| Critique → fix → verify loop on a visual artifact | 1 | **Executed.** v1 defects found by looking at the render: clipped "96 µm" label (High for a board); white "surface" band invisible (Med); all-caps mono labels and middle-dot strings, two AI-default tells from `visual-taste.md` (Med); weak car silhouette (Low). v2 fixed the first three, verified by re-render; silhouette left open | `laboratory-v1.png` vs `laboratory.png` |
| QA screenshot tool at mobile width with console capture | — | **Executed.** `measure.mjs shot … --w 390 --h 844 --full` → PNG + "No console errors" | Session |
| On-demand skill loading | — | **Executed.** `npx -y ui-skills list` (≈1000 entries) and `get emilkowalski/improve-animations` printed SKILL.md | Session |
| Routing traces for scenarios 1–5 | 1–5 | **Simulated** (table §2 reasoned against the orchestrator; not run by a fresh agent) | This file |
| Three directions, research doc, strategy doc, DESIGN.md, implementation, multi-viewport QA of a built site | 1–5 | **Not run** | — |

**Verdict of run 1:** the tooling the workflow relies on works (with known weak spots in reference search), and the critique loop works on a real render. End-to-end behaviour from a one-line brief by a fresh agent has **not** been demonstrated.

### Next benchmark (recommended)

Fresh session, brief: "Build a website for a premium automotive detailing studio." Run to the T4 checkpoint (research, strategy, three rendered direction boards, critique). Then score against §1 and log as Run 2. Repeat with scenario 5 to test the `data-dense` path.
