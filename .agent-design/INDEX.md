# `.agent-design/` — Design Engineering Intelligence System

The canonical source of truth for how agents in this workspace research, strategise, direct, design, build and critique digital experiences. Give it a business idea; it sizes the task, runs only the stages that task needs, routes to verified skills, produces real artifacts, and inspects the rendered result before calling anything done.

**Start here:** [`BOOT.md`](BOOT.md) (any agent). Depth for large-context agents: [`orchestrator/SKILL.md`](orchestrator/SKILL.md).

## Map

| Path | Responsibility | Stage |
| --- | --- | --- |
| [`BOOT.md`](BOOT.md) | Universal entry: capability lanes and tiers | All |
| `bin/ad.mjs`, `tools/` | Executable workflow: step gates, token generator, lint, rendered QA | All |
| [`steps/`](steps/) | One short card per step, usable by small models | All |
| [`adapters/chat-prompt.md`](adapters/chat-prompt.md) | For agents with no file or tool access | All |
| `install.mjs` | Adds the system and agent adapters to any project | — |
| `benchmarks/`, `tests/` | Ten briefs, sandboxed runner, tool regression tests | Validation |
| [`orchestrator/SKILL.md`](orchestrator/SKILL.md) | Task sizing (T0–T4 + signals), stage graph with gates, ask/assume rules, precedence, honesty rules | All |
| [`orchestrator/skill-routing.md`](orchestrator/skill-routing.md) | Which skill/tool per stage: when, input, output, validation, sequencing; capability check | All |
| [`orchestrator/artifact-templates.md`](orchestrator/artifact-templates.md) | `design/<slug>/` folder layout and templates for every artifact | All |
| [`intelligence/domain-and-user-research.md`](intelligence/domain-and-user-research.md) | Business understanding, competitor research, decision models, evidence tags | 1–3 |
| [`intelligence/experience-strategy.md`](intelligence/experience-strategy.md) | Positioning, IA, journeys, conversion, page architecture, content | 4 |
| [`intelligence/creative-and-brand-direction.md`](intelligence/creative-and-brand-direction.md) | Three directions + distinctness test + scoring; brand system; art direction and asset briefs | 5, 7, 8 |
| [`intelligence/moodboards-and-visual-artifacts.md`](intelligence/moodboards-and-visual-artifacts.md) | Reference boards, taste canvases, rendered direction boards; tested commands | 6 |
| [`intelligence/design-system-and-layout.md`](intelligence/design-system-and-layout.md) | Composition, grid, type scale, tokens, `DESIGN.md` template | 9 |
| [`principles/motion-engineering.md`](principles/motion-engineering.md) | When motion earns its place, spec format, tool choice, performance and reduced motion | 10 |
| [`intelligence/design-engineering.md`](intelligence/design-engineering.md) | Build order, component discovery and adaptation, engineering rules | 11 |
| [`quality/visual-qa.md`](quality/visual-qa.md) | Screenshot capture commands, inspection checklist, defect loop | 12 |
| [`intelligence/decision-and-critique.md`](intelligence/decision-and-critique.md) | Decision log, seven review lenses, scoring rubric with caps, stop rule | 5, 12 |
| [`intelligence/scenario-tests.md`](intelligence/scenario-tests.md) | Five scenario tests, failure modes, execution log | Validation |
| [`principles/visual-taste.md`](principles/visual-taste.md) | Anti-default rules (AI-generated tells) and what good looks like | 5, 9, 12 |
| [`principles/design-thinking.md`](principles/design-thinking.md) | The judgement behind the process | — |
| [`principles/domain-adaptation.md`](principles/domain-adaptation.md) · [`workflows/domain-profiles.md`](workflows/domain-profiles.md) | Deriving visuals from the subject; category conventions as priors | 2, 5 |
| [`workflows/new-website.md`](workflows/new-website.md) · [`workflows/redesign.md`](workflows/redesign.md) · [`workflows/component-development.md`](workflows/component-development.md) | Runbooks for T4, T3, T1 | — |
| [`registries/skills.yaml`](registries/skills.yaml) | Facts about every skill: location, status, trust, how to load, verification | — |
| [`registries/component-sources.yaml`](registries/component-sources.yaml) | Component/pattern sources with verification status | 11 |
| [`registries/animation-tools.yaml`](registries/animation-tools.yaml) | Motion tool decision order | 10 |
| [`registries/design-references.yaml`](registries/design-references.yaml) | Where to look for references, by question | 2, 6 |
| [`quality/security-and-provenance.md`](quality/security-and-provenance.md) | Untrusted-input rules, new-skill checklist, blocked skills | All |
| [`quality/agent-compatibility.md`](quality/agent-compatibility.md) | How Claude Code / Antigravity / Codex / Cursor load this; where skills physically live | — |
| [`quality/system-audit.md`](quality/system-audit.md) | Baseline and current ratings with evidence | — |
| `quality/validate.mjs` | `node .agent-design/quality/validate.mjs` — links, registry fields, routing integrity, blocked-skill guard | — |
| `validation/` | Evidence from executed validation runs (e.g. a rendered direction board) | — |

## Capability status (honest)

| Capability | Status |
| --- | --- |
| Task sizing, stage graph, routing, templates | Documented and wired into Claude Code via root `CLAUDE.md` |
| Web research | Tool verified (WebSearch) |
| Headless screenshots for boards and QA | Verified (Edge, `measure.mjs shot`, `file://` + `https://`) |
| Reference boards | Partly verified (`museum`, `sites` OK; `commons` returned nothing) |
| Rendered direction boards | Demonstrated once (`validation/automotive-detailing/boards/`) |
| Image generation | **Not available** in this environment — briefs and drawn compositions instead |
| Full end-to-end project run | **Not yet demonstrated** — see `intelligence/scenario-tests.md` |

## Legacy material (kept, not canonical)

`design-engineering-orchestrator/`, `docs/design-engineering/` and root `SKILLS.md` predate this system. They carry "superseded" banners and point here. `design-engineering-audit-bundle.zip` is an earlier snapshot of the same files.
