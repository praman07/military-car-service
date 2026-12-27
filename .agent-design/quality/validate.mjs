#!/usr/bin/env node
// Validates the .agent-design system. Node 18+, no dependencies.
// Usage: node .agent-design/quality/validate.mjs
//
// Checks:
//  1. Every relative Markdown link and backticked relative path in .agent-design resolves.
//  2. Every skill named in routing (orchestrator/skill-routing.md + workflows) exists in registries/skills.yaml.
//  3. No blocked skill is routed anywhere.
//  4. Every skills.yaml entry has the required fields.
//  6. Step cards, entry point and tools exist and stay small.
//  5. Every on-disk skill path in skills.yaml exists on this machine (warning only: host-specific).
// Exit code 1 on any error. Warnings do not fail.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, dirname, resolve, relative } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const warnings = []

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}
const files = walk(root)
const md = files.filter((f) => f.endsWith('.md'))
const rel = (f) => relative(root, f).replaceAll('\\', '/')

// 1. links
for (const f of md) {
  const text = readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '')
  const targets = new Set()
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) targets.add(m[1])
  for (const m of text.matchAll(/`((?:\.\.\/|\.\/)[^`\s]+\.(?:md|yaml|mjs))`/g)) targets.add(m[1])
  for (const t of targets) {
    if (/^(https?:|mailto:|#)/.test(t)) continue
    const clean = t.split('#')[0]
    if (!clean) continue
    if (!existsSync(resolve(dirname(f), clean))) errors.push(`broken link: ${rel(f)} -> ${t}`)
  }
}

// parse skills.yaml (minimal: "- name:" blocks with "key: value" lines)
const yamlPath = join(root, 'registries/skills.yaml')
const skills = new Map()
let cur = null
for (const line of readFileSync(yamlPath, 'utf8').split(/\r?\n/)) {
  const n = line.match(/^\s*- name:\s*(\S+)/)
  if (n) { cur = { name: n[1] }; skills.set(n[1], cur); continue }
  const kv = line.match(/^\s{4,}([a-z_]+):\s*(.*)$/)
  if (cur && kv) cur[kv[1]] = kv[2].replace(/^["']|["']$/g, '')
}

// 4. required fields
const required = ['source', 'status', 'trust', 'load', 'use_for']
for (const s of skills.values()) {
  for (const k of required) if (!s[k]) errors.push(`skills.yaml: ${s.name} missing "${k}"`)
}

// 5. on-disk paths
for (const s of skills.values()) {
  const p = s.path
  if (!p) continue
  const abs = p.startsWith('~/') ? join(homedir(), p.slice(2)) : resolve(root, '..', p)
  if (!existsSync(abs)) warnings.push(`skill path not found on this machine: ${s.name} -> ${p}`)
}

// 2 + 3. routing references: skill names written as `name` inside routing tables
const routingFiles = [join(root, 'orchestrator/skill-routing.md'), ...md.filter((f) => rel(f).startsWith('workflows/'))]
const blocked = [...skills.values()].filter((s) => s.status === 'blocked').map((s) => s.name)
const knownNonSkills = new Set(['DESIGN.md'])
for (const f of routingFiles) {
  if (!existsSync(f)) { errors.push(`missing routing file: ${rel(f)}`); continue }
  const text = readFileSync(f, 'utf8')
  for (const m of text.matchAll(/\[skill:([a-z0-9@/_.-]+)\]/g)) {
    const name = m[1]
    if (knownNonSkills.has(name)) continue
    if (!skills.has(name)) errors.push(`routed skill not in registry: ${rel(f)} -> ${name}`)
    if (blocked.includes(name)) errors.push(`BLOCKED skill routed: ${rel(f)} -> ${name}`)
  }
}

// 6. executable layer: every tier step has a card, and every card is reachable
const { TIERS } = await import('../tools/flow.mjs')
const used = new Set(Object.values(TIERS).flat())
for (const step of used) if (!existsSync(join(root, 'steps', `${step}.md`))) errors.push(`missing step card: ${step}`)
for (const f of md.filter((f) => rel(f).startsWith('steps/'))) {
  const name = rel(f).slice(6, -3)
  if (name !== 'patterns' && !used.has(name)) errors.push(`step card not used by any tier: ${name}`)
  if (readFileSync(f, 'utf8').length > 4000) errors.push(`step card over 4000 characters (small models): ${name}`)
}
for (const p of ['BOOT.md', 'bin/ad.mjs', 'install.mjs', 'adapters/chat-prompt.md']) if (!existsSync(join(root, p))) errors.push(`missing: ${p}`)

for (const w of warnings) console.log('warn  ' + w)
for (const e of errors) console.log('ERROR ' + e)
console.log(`\n${md.length} markdown files, ${skills.size} registered skills, ${errors.length} errors, ${warnings.length} warnings`)
process.exit(errors.length ? 1 : 0)
