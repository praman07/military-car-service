# Project instructions

## Design and frontend work

For any website, page, UI, brand, component, motion or visual-design task, follow the design engineering system in `.agent-design/`:

1. Read `.agent-design/BOOT.md` first. It sizes the task and runs the gated workflow (`node .agent-design/bin/ad.mjs start "<request>"`). For new-brand or redesign work also read `.agent-design/orchestrator/SKILL.md`.
2. Use `.agent-design/orchestrator/skill-routing.md` to choose skills. Many routed skills live in `~/.gemini/config/skills/` and must be read by path (see `.agent-design/registries/skills.yaml`).
3. Never load the blocked `design-taste-frontend` (Leonxlnx/taste-skill) skill.
4. After editing anything in `.agent-design/`, run `node .agent-design/quality/validate.mjs`.

`design-engineering-orchestrator/`, `docs/design-engineering/` and `SKILLS.md` are superseded legacy references.

## Application

The Next.js app lives in `web/`. Read `web/AGENTS.md` before writing code there.
