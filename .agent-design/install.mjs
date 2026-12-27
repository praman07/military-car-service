#!/usr/bin/env node
// Install the system into any project and point every agent at it.
//   node .agent-design/install.mjs <project-dir> [--dry-run]
// Only ever adds: existing instruction files get one marked block appended (or refreshed).
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname, resolve, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const dry = args.includes('--dry-run')
const target = args.find((a) => !a.startsWith('--'))
if (!target) { console.error('usage: node .agent-design/install.mjs <project-dir> [--dry-run]'); process.exit(2) }
const project = resolve(target)

// Benchmarks, test logs and past outputs stay home: they would leak expected answers into new runs.
const private_ = ['benchmarks', 'validation', 'tests', 'quality/system-audit.md', 'quality/evaluation', 'intelligence/scenario-tests.md', 'workflows/domain-profiles.md']
const destination = join(project, '.agent-design')
if (resolve(destination) !== resolve(source)) {
  if (!dry) cpSync(source, destination, { recursive: true, filter: (from) => { const r = relative(source, from).split(sep).join('/'); return !private_.some((p) => r === p || r.startsWith(p + '/')) } })
  console.log(`${dry ? 'would copy' : 'copied'} system → ${destination}`)
}

const BEGIN = '<!-- agent-design:start -->', END = '<!-- agent-design:end -->'
const pointer = `${BEGIN}
## Design and frontend work
Before any website, page, UI, component, redesign, brand or motion task, read \`.agent-design/BOOT.md\` and follow it.
If you can run commands, the first one is: \`node .agent-design/bin/ad.mjs start "<the request>"\`
${END}`

const skill = `---
name: agent-design
description: Design and build websites, pages, app screens, components and redesigns. Use for any UI, frontend, landing page, dashboard, brand or motion request.
---

Read \`.agent-design/BOOT.md\` from the project root and follow it.
`

const adapters = [
  ['AGENTS.md', 'Codex, OpenCode, Antigravity, Cursor, Copilot and other AGENTS.md readers'],
  ['CLAUDE.md', 'Claude Code'],
  ['GEMINI.md', 'Gemini CLI and Antigravity'],
]
function write(file, content) {
  if (dry) return
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}
for (const [name, who] of adapters) {
  const file = join(project, name)
  const old = existsSync(file) ? readFileSync(file, 'utf8') : ''
  if (old && !old.includes(BEGIN) && old.includes('.agent-design/')) { console.log(`kept ${name}: it already points at .agent-design`); continue }
  const updated = old.includes(BEGIN) ? old.replace(new RegExp(`${BEGIN}[\\s\\S]*?${END}`), () => pointer) : `${old.trimEnd()}${old ? '\n\n' : ''}${pointer}\n`
  if (updated === old) { console.log(`unchanged ${name}`); continue }
  write(file, updated)
  console.log(`${dry ? 'would write' : 'wrote'} ${name} (${who})`)
}
for (const path of ['.agents/skills/agent-design/SKILL.md', '.claude/skills/agent-design/SKILL.md']) {
  const file = join(project, path)
  if (existsSync(file)) { console.log(`unchanged ${path}`); continue }
  write(file, skill)
  console.log(`${dry ? 'would write' : 'wrote'} ${path}`)
}
