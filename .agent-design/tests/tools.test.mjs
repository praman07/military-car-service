// node --test .agent-design/tests/
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { makeTokens, contrast } from '../tools/tokens.mjs'
import { lint } from '../tools/lint.mjs'
import { findBrowser } from '../tools/qa.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const temp = () => mkdtempSync(join(tmpdir(), 'ad-test-'))
const ad = (cwd, ...args) => spawnSync(process.execPath, [join(root, 'bin/ad.mjs'), ...args], { cwd, encoding: 'utf8' })

test('tokens keep contrast for any hue, chroma and mode', () => {
  for (const mode of ['light', 'dark']) for (let hue = 0; hue < 360; hue += 30) for (const c of [0, 0.04]) {
    const { colors } = makeTokens({ mode, hue, chroma: c, 'accent-hue': (hue + 90) % 360, 'accent-chroma': 0.2 })
    for (const bg of [colors.ground, colors.surface]) {
      assert.ok(contrast(colors.ink, bg) >= 7, `ink ${mode} ${hue}`)
      for (const k of ['ink-muted', 'accent', 'danger', 'success', 'warning']) assert.ok(contrast(colors[k], bg) >= 4.5, `${k} ${mode} ${hue}`)
      assert.ok(contrast(colors['line-strong'], bg) >= 3, `line-strong ${mode} ${hue}`)
    }
    assert.ok(contrast(colors['accent-ink'], colors.accent) >= 4.5, `accent-ink ${mode} ${hue}`)
  }
})

test('tokens reject bad input', () => {
  assert.throws(() => makeTokens({ mode: 'sepia' }))
  assert.throws(() => makeTokens({ ratio: 3 }))
  assert.throws(() => makeTokens({ hue: 'blue' }))
})

test('lint flags the defects and stays quiet on a clean page', () => {
  const rules = (s) => new Set(lint(s).map((f) => f.rule))
  const bad = rules('<html><head><style>a{outline:none}.h{background:linear-gradient(90deg,#6366f1,#a855f7)}</style></head><body><img src=x><div onClick="a">Lorem ipsum</div><p>Trusted by 500+ happy clients</p></body></html>')
  for (const r of ['viewport', 'alt', 'focus', 'click-div', 'lorem', 'invented-proof', 'purple-gradient']) assert.ok(bad.has(r), r)
  const good = '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Bike workshop</title></head><body><main><h1>Bikes fixed while you work</h1></main></body></html>'
  assert.deepEqual(lint(good), [])
  const form = good.replace('</main>', '<label for="n">Your name</label><input id="n"><label for="c">Your company</label><input id="c"></main>')
  assert.deepEqual(lint(form).map((f) => f.rule), [], 'form labels are not placeholders')
  assert.ok(rules('<p>Your Company Here</p><p>TODO write this</p>').has('placeholder'))
})

test('workflow refuses to advance until the step is really done', () => {
  const dir = temp()
  assert.equal(ad(dir, 'start', 'A page for a bike workshop', '--tier', 'quick').status, 0)
  assert.equal(ad(dir, 'next').status, 1, 'no brief yet')
  writeFileSync(join(dir, 'design/brief.md'), '## Request\nx\n## Facts\n\n## Assumptions\n\n## Tools\n')
  assert.equal(ad(dir, 'next').status, 1, 'empty headings')
  writeFileSync(join(dir, 'design/brief.md'), ['Request', 'Facts', 'Assumptions', 'Tools'].map((h) => `## ${h}\nA real sentence about the bike workshop.`).join('\n'))
  assert.equal(ad(dir, 'next').status, 0)
  writeFileSync(join(dir, 'index.html'), '<html><body><img src="a"></body></html>')
  const blocked = ad(dir, 'next')
  assert.equal(blocked.status, 1)
  assert.match(blocked.stdout, /High defect/)
  rmSync(dir, { recursive: true, force: true })
})

test('direction step requires three different worlds', () => {
  const dir = temp()
  ad(dir, 'start', 'x site', '--tier', 'full')
  const state = JSON.parse(readFileSync(join(dir, 'design/run.json'), 'utf8'))
  writeFileSync(join(dir, 'design/run.json'), JSON.stringify({ ...state, index: state.steps.indexOf('direction') }))
  const doc = (worlds) => worlds.map((w, i) => `## Direction ${'ABC'[i]}: n\nWorld: ${w}\nIdea: ${'long enough explanation '.repeat(8)}`).join('\n') + '\n## Choice\nA, because it fits the audience best.'
  writeFileSync(join(dir, 'design/direction.md'), doc(['ledger', 'ledger', 'ledger']))
  assert.equal(ad(dir, 'next').status, 1)
  writeFileSync(join(dir, 'design/direction.md'), doc(['ledger', 'workbench', 'night shift']))
  assert.equal(ad(dir, 'next').status, 0)
  rmSync(dir, { recursive: true, force: true })
})

test('install is additive and idempotent, and leaks no benchmarks', () => {
  const dir = temp()
  writeFileSync(join(dir, 'AGENTS.md'), '# Mine\nKeep this.\n')
  for (let i = 0; i < 2; i++) assert.equal(spawnSync(process.execPath, [join(root, 'install.mjs'), dir]).status, 0)
  const agents = readFileSync(join(dir, 'AGENTS.md'), 'utf8')
  assert.match(agents, /Keep this\./)
  assert.equal(agents.match(/agent-design:start/g).length, 1)
  assert.ok(existsSync(join(dir, '.agent-design/BOOT.md')))
  for (const p of ['benchmarks', 'validation', 'tests', 'intelligence/scenario-tests.md']) assert.ok(!existsSync(join(dir, '.agent-design', p)), p)
  rmSync(dir, { recursive: true, force: true })
})

test('rendered QA finds measured defects', { skip: !findBrowser() && 'no Chrome/Edge' }, () => {
  const dir = temp()
  writeFileSync(join(dir, 'p.html'), '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>t</title></head><body><main><h1>T</h1><p style="color:#ccc">faint text here</p><div style="width:900px">wide</div><input></main></body></html>')
  const r = ad(dir, 'qa', 'p.html')
  assert.equal(r.status, 1, r.stderr)
  const rules = JSON.parse(readFileSync(join(dir, 'design/qa/report.json'), 'utf8')).findings.map((f) => f.rule)
  for (const rule of ['overflow', 'contrast', 'no-label']) assert.ok(rules.includes(rule), rule)
  rmSync(dir, { recursive: true, force: true })
})
