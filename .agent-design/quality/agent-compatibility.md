# Cross-Agent Compatibility

One core (`.agent-design/`), thin adapters. Every adapter says the same thing: read `BOOT.md`.
`node .agent-design/install.mjs <project>` writes all adapters into any project (additive, idempotent).

| Agent | Entry it reads | Lane in BOOT.md | Notes |
| --- | --- | --- | --- |
| Claude Code | `CLAUDE.md`, `.claude/skills/agent-design/SKILL.md` | A (runs `node`) | Sub-agents available for independent critique |
| OpenAI Codex | `AGENTS.md`, `.agents/skills/agent-design/SKILL.md` | A | |
| OpenCode | `AGENTS.md`, `.agents/skills`, `.claude/skills` | A | Free models ran the workflow in sandbox tests (2026-12-27) |
| Gemini CLI | `GEMINI.md`, `.agents/skills` | A | |
| Antigravity | `AGENTS.md` / `GEMINI.md` | A | Also auto-loads `~/.gemini/config/skills/` helper skills |
| Cursor, Copilot, others | `AGENTS.md` | A or B | |
| Any agent without a shell | `steps/` cards read in order | B | No measured QA; must say so |
| Chat-only model | `adapters/chat-prompt.md` pasted | C | No files, no rendering |

## What differs by capability

| Capability | With it | Without it |
| --- | --- | --- |
| Run `node` (22+) | Gated steps (`ad next`), computed tokens, lint, rendered QA | Read cards manually; tokens chosen by hand; report "unmeasured" |
| Chrome/Edge installed | `ad qa` screenshots at 390/768/1440 + measured defects | `ad next --skip "no browser"`; report "visually unverified" |
| View images | Agent inspects its own screenshots in `check` and `critique` | Critique from measured report only; say so |
| Web search | Real competitors and sources in `understand` | Model knowledge, every claim labelled (guess) |
| Sub-agents / fresh session | Independent critique | Self-review, labelled as such |
| Image generation | Original imagery | SVG/CSS art in the direction's language, or labelled photo slots |

Optional helper skills (`find-references`, `extract-taste`, …) live wherever the host installs them; their `path` is in `registries/skills.yaml`. The core workflow never requires them.
