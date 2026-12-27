# System Audit — Ratings and Evidence

Audited 2026-12-27 by reading every file in `.agent-design/`, `design-engineering-orchestrator/`, `docs/design-engineering/`, `SKILLS.md`, every installed skill on disk, and by running the tools. Capability levels: **Documented** (written down) → **Implemented** (wired, loadable, runnable) → **Tested** (tool ran successfully) → **Demonstrated** (produced a real artifact through the workflow). Re-audit after each benchmark run and update this file.

## 1. Baseline (before changes)

Main findings:
- **Not wired into Claude Code.** No root `CLAUDE.md`; nothing loaded `.agent-design/`. The routed skills live in `~/.gemini/config/skills/`, which Claude Code does not auto-discover, and the registry gave no way to load them.
- **Three parallel systems:** `.agent-design/`, `design-engineering-orchestrator/` (a second `SKILL.md` orchestrator with a competing trigger description), and `docs/design-engineering/` + `SKILLS.md`. The anti-slop rules existed **only** in the legacy folder.
- **Routing to skills marked "candidate":** `better-typography`, `better-layout`, `better-colors` routed in scenario tests while the registry marked them uninstalled. In fact they *were* fetchable via `npx ui-skills get`; the registry statuses were wrong in both directions.
- **One-size process:** a fixed 18-step list; no task sizing; no artifacts, locations or exit gates.
- **Missing stages:** experience strategy (IA, journeys, conversion), design-system/`DESIGN.md` generation for greenfield work, component discovery procedure, executable QA procedure.
- **Moodboards:** one sentence; no procedure; no tested tool path.
- **Self-certified validation:** `scenario-tests.md` hard-coded palettes and fonts per industry (pre-deciding outputs) and declared itself verified.
- **Contradictions:** `baseline-ui` "never animate / never change tracking / never use gradients" versus creative direction, with no stated resolution; `visual-qa.md` made one skill's taste values (specific inset outline colours) universal; domain profiles prescribed a specific "green/steel accent" for automotive.
- **Stale sources:** Origin UI (now coss ui); "Keyboard UI", "BUI", "AI Elements", "uxsnaps" requested but absent.
- **Links:** all 16 relative links resolved (link hygiene was fine; the semantic references were the problem).
- **Security block** on `Leonxlnx/taste-skill` correctly recorded in three places.

| Dimension | Score | Evidence | Weakness | What 10 needs |
| --- | --- | --- | --- | --- |
| Architecture | 4 | Clear folder map | 3 parallel systems; not loaded by Claude Code | One canonical, wired, validated system |
| Research intelligence | 3 | Good questions + evidence tags | No procedure, tools, outputs or depth control | Executed research with sources, repeatedly |
| User psychology | 3 | JTBD/objection list | No decision-model method or sources | Decision models validated against real reviews/users |
| Product strategy | 2 | — | No IA/journey/conversion stage | Strategy artifacts traced to research, proven in builds |
| Creative direction | 3 | "3 directions, not palette swaps" | No way to force or test distinctness | Distinctness test passing on real boards, human-judged |
| Brand intelligence | 2.5 | Short list | No system spec | Full brand systems produced and reviewed |
| Visual taste | 3 | Anti-slop list (legacy only) | Not in canonical path | Taste rules applied in critique with evidence |
| Art direction | 2.5 | Asset spec fields | No technique choice, no authenticity rules beyond one line | Briefs that produce real shoots/assets |
| Layout intelligence | 2 | — | No composition method | Composition reasoning visible in builds |
| Typography | 2.5 | Line length, tabular numerals | No system method | Type systems proven in renders |
| Motion engineering | 5 | Tool matrix, motion contract | No "when not to animate" logic or spec artifact | Specs implemented and measured |
| Design engineering | 3 | Layered build order | No discovery/adaptation procedure | Proven in shipped code |
| Skill orchestration | 3 | Registry + routing table | Routes unusable in Claude Code; wrong statuses | Verified routes, used correctly by fresh agents |
| Component intelligence | 2.5 | URL list | No procedure; stale entries | Procedure demonstrated on real components |
| Accessibility | 4 | Floor stated; skill routed | No QA procedure | Audited builds |
| Performance | 4 | Blur/compositor rules | No budgets | Budgets measured in builds |
| Responsive design | 3 | 3 viewports | No mobile-composition thinking | Designed mobile compositions verified |
| Quality assurance | 3 | Checklist | No tool commands, no defect loop | Executed QA loops on builds |
| Workflow execution | 2 | Workflows listed | No artifacts, gates, or ask/assume rules | Fresh agent completes T4 unaided |
| Reliability | 3 | Links OK | Wrong statuses, self-certified tests, no validator | Validator + benchmark history |

**Baseline overall: 3.0 / 10** (weighted, below). Mostly *documented*; little *implemented* for Claude Code; nothing *demonstrated*.

## 2. After changes (same date)

| Dimension | Before | After | Level reached | Evidence | Why not higher |
| --- | --- | --- | --- | --- | --- |
| Architecture | 4 | 7 | Implemented | One canonical system, legacy banners, `CLAUDE.md` wiring, validator passes | Not yet proven by a fresh agent |
| Research intelligence | 3 | 6 | Tested | Procedure + depth table + template; WebSearch executed on scenario 1 | No complete research doc produced |
| User psychology | 3 | 5.5 | Documented | Decision-model method, journey mapping, source order | Not executed |
| Product strategy | 2 | 5.5 | Documented | New Stage 4 with traceability rule and templates | Not executed |
| Creative direction | 3 | 6 | Partly demonstrated | Generation method, distinctness test, weighted scoring; one rendered direction | Only 1 of 3 directions rendered; no human judgement yet |
| Brand intelligence | 2.5 | 5.5 | Documented | Brand system table with derivation rules | Not executed |
| Visual taste | 3 | 6.5 | Partly demonstrated | Canonical anti-default rules; the critique caught two tells in the agent's own board | Taste of full builds untested |
| Art direction | 2.5 | 6 | Documented | Slot inventory, technique table, 3D gate, brief format, authenticity rules | No image generation available; no briefs used in a shoot |
| Layout intelligence | 2 | 5.5 | Documented | Composition-first method, wireframes desktop + mobile | Not executed |
| Typography | 2.5 | 5.5 | Partly demonstrated | Type system rules; a real specimen rendered | One specimen only |
| Motion engineering | 5 | 6.5 | Documented | When-to-move logic, spec lines, decision order incl. View Transitions | Not implemented in a build |
| Design engineering | 3 | 5.5 | Documented | Build order, discovery/adaptation procedure, rules | Not executed |
| Skill orchestration | 3 | 7 | Tested | Verified registry (46 entries), stage routing with input/output/validation, load instructions per host, `npx ui-skills get` tested | Fresh-agent routing not observed |
| Component intelligence | 2.5 | 6 | Tested | 18 sources HTTP-checked; Origin UI → coss ui; unverified ones quarantined | Procedure not run on a real component |
| Accessibility | 4 | 5.5 | Documented | Floor in engineering rules, QA checks, lens 7 | No audited build |
| Performance | 4 | 5.5 | Documented | Budgets section in DESIGN.md template, motion rules | Nothing measured |
| Responsive design | 3 | 5.5 | Documented | Mobile composition, breakpoint method, 5-width QA | No build verified |
| Quality assurance | 3 | 6.5 | Tested + loop demonstrated | Working screenshot command with console capture; defect log; critique → fix → verify executed on a board | Not run on a built site; no interactive (click/keyboard) tool verified |
| Workflow execution | 2 | 5 | Implemented | Tiers, signals, gates, ask/assume table, artifact layout | No end-to-end run |
| Reliability | 3 | 7 | Tested | `validate.mjs` (links, fields, routing, blocked guard) passes; honest execution log | One benchmark run, partial |

**Weights:** creative direction, visual taste, skill orchestration, QA and workflow execution ×1.5; all others ×1.

**Overall after changes: 6.0 / 10** (baseline 3.0, +3.0; weighted sums 134.5 vs 67 over 22.5 weight units).

Most dimensions sit at 5–6 on purpose: they're now *documented and implemented*, but not *demonstrated*. Per the rubric, documentation alone can't score above 6. A dimension moves above 7 only after a benchmark run produces its artifact and it survives critique.

## 3. Readiness

**Verdict: Structurally ready, not behaviourally validated** — close to "Ready for controlled real-world benchmark". The tools it depends on are verified, and the critique loop works on a real render. A fresh agent hasn't yet taken a one-line brief end to end.
