> **Superseded (2026-12-27).** Historical reference only. The canonical system is [`.agent-design/`](../../.agent-design/INDEX.md); do not follow this file where they differ.

# Agent Compatibility Guide

The `design-engineering-orchestrator` follows the portable **Agent Skills** convention (`SKILL.md` with YAML frontmatter + relative supporting files) so it works across compatible coding agents without hardcoded host paths.

## Supported Agents

| Agent | Skill Discovery Path | Notes |
| --- | --- | --- |
| **Antigravity** | `~/.gemini/config/skills/<name>/SKILL.md` | Automatically loads matching skills into context |
| **Claude Code** | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/` | Also supports plugins (e.g., `21st`) |
| **Cursor** | `.cursor/rules/` or Agent Skills folder | Point rule to `design-engineering-orchestrator/SKILL.md` |
| **Codex / Generic** | Repo-local `design-engineering-orchestrator/SKILL.md` | Reference via `AGENTS.md` or system prompt |

## Portability Rules

- Use relative markdown links (`references/...`, `workflows/...`) inside the orchestrator folder.
- Never hardcode user-specific OS paths (`C:\Users\...`, `/Users/...`) inside portable skill instructions.
- When a routed specialist skill is missing locally, fall back gracefully to `npx ui-skills get <owner/skill>` (after checking provenance) or the orchestrator's concise reference docs.
