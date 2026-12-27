// The workflow as a state machine. The agent only ever needs `ad next`: it checks the
// current step's output and prints either what is missing or the next step card.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { lint, format } from './lint.mjs'

const steps = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'steps')

export const TIERS = {
  quick: ['brief', 'build', 'check'],
  page: ['brief', 'plan', 'design', 'build', 'check', 'critique'],
  full: ['brief', 'understand', 'plan', 'direction', 'design', 'build', 'check', 'critique'],
}
const HEADINGS = {
  brief: ['Request', 'Facts', 'Assumptions', 'Tools'],
  understand: ['Audience', 'Worries', 'Category habits', 'Opportunity', 'Sources'],
  plan: ['Primary action', 'Sections', 'Copy', 'States'],
  direction: ['Direction A', 'Direction B', 'Direction C', 'Choice'],
  design: ['Tokens', 'Composition', 'Signature', 'Motion', 'Imagery'],
  critique: ['Looked at', 'Scores', 'Weakest point', 'Fixed', 'For the client'],
}

const dir = () => join(process.cwd(), 'design')
const statePath = () => join(dir(), 'run.json')
const save = (state) => writeFileSync(statePath(), JSON.stringify(state, null, 2))

export function sections(markdown) {
  const out = new Map()
  let current
  for (const line of markdown.split(/\r?\n/)) {
    const m = line.match(/^##\s+(.+?)\s*$/)
    if (m) { current = m[1]; out.set(current, []) } else if (current) out.get(current).push(line)
  }
  return new Map([...out].map(([k, v]) => [k, v.join('\n').trim()]))
}

function checkDocument(step, text) {
  const found = sections(text), problems = []
  for (const h of HEADINGS[step]) {
    const key = [...found.keys()].find((k) => k.toLowerCase().startsWith(h.toLowerCase()))
    if (!key) problems.push(`missing heading "## ${h}"`)
    else if (found.get(key).length < (step === 'direction' && h !== 'Choice' ? 150 : 15)) problems.push(`"## ${h}" is empty or too thin — write real content`)
  }
  if (/<(name|the real[- ]world|why |how |character |light or dark|the ONE)[^>]*>/i.test(text)) problems.push('template placeholders <…> are still in the file')
  if (step === 'direction') {
    const worlds = [...text.matchAll(/^\s*World:\s*(.+)$/gim)].map((m) => m[1].trim().toLowerCase())
    if (worlds.length < 3 || new Set(worlds).size < 3) problems.push('each direction needs its own different "World:" line')
  }
  return problems
}

export function gate(state) {
  const step = state.steps[state.index]
  const target = resolve(process.cwd(), state.target)
  const isUrl = /^https?:/.test(state.target)
  if (step === 'build') {
    if (isUrl) return []
    if (!existsSync(target)) return [`${state.target} does not exist yet`]
    const source = readFileSync(target, 'utf8')
    const high = lint(source, state.target).filter((f) => f.severity === 'High')
    const problems = high.length ? [`lint found ${high.length} High defect(s):\n${format(high)}`] : []
    if (/<style data-ad-tokens>\s*<\/style>/.test(source)) problems.push('tokens were never inserted: run `ad tokens <options> --into ' + state.target + '`')
    return problems
  }
  if (step === 'check') {
    const report = join(dir(), 'qa', 'report.json')
    if (!existsSync(report)) return [`no QA report: run \`node .agent-design/bin/ad.mjs qa ${state.target}\``]
    if (!isUrl && existsSync(target) && statSync(report).mtimeMs < statSync(target).mtimeMs) return ['the page changed after the last QA run: run `ad qa` again']
    const r = JSON.parse(readFileSync(report, 'utf8'))
    return r.high ? [`QA still reports ${r.high} High defect(s): read design/qa/report.md, fix, re-run \`ad qa\``] : []
  }
  const file = join(dir(), `${step}.md`)
  if (!existsSync(file)) return [`design/${step}.md has not been written`]
  return checkDocument(step, readFileSync(file, 'utf8'))
}

const card = (state) => `\n[${state.index + 1}/${state.steps.length}] ${state.steps[state.index]}\n\n${readFileSync(join(steps, `${state.steps[state.index]}.md`), 'utf8')}\nWhen done, run: node .agent-design/bin/ad.mjs next`

export function start(brief, { tier = 'full', target = 'index.html', force = false } = {}) {
  if (!TIERS[tier]) throw new Error(`--tier must be one of ${Object.keys(TIERS).join(', ')}`)
  if (!brief) throw new Error('give the request: ad start "Build a website for …"')
  mkdirSync(dir(), { recursive: true })
  if (existsSync(statePath()) && !force) {
    const old = JSON.parse(readFileSync(statePath(), 'utf8'))
    if (old.index < old.steps.length) return `A run is already in progress ("${old.brief}"). Continue with \`ad next\`, or restart with --force.`
  }
  const state = { brief, tier, target, steps: TIERS[tier], index: 0, skipped: [] }
  save(state)
  return `Run started (${tier}): ${brief}\n${card(state)}`
}

export function next({ skip } = {}) {
  if (!existsSync(statePath())) return { ok: false, text: 'No run yet. Start one: node .agent-design/bin/ad.mjs start "<the request>"' }
  const state = JSON.parse(readFileSync(statePath(), 'utf8'))
  if (state.index >= state.steps.length) return { ok: true, text: finished(state) }
  if (skip) state.skipped.push({ step: state.steps[state.index], reason: skip })
  else {
    const problems = gate(state)
    if (problems.length) return { ok: false, text: `NOT DONE — step "${state.steps[state.index]}":\n- ${problems.join('\n- ')}\n${card(state)}` }
  }
  state.index++
  save(state)
  return { ok: true, text: state.index >= state.steps.length ? finished(state) : card(state) }
}

const finished = (state) => `Workflow complete for "${state.brief}".
Tell the user: what you built, the direction chosen and why, what was verified, every [confirm] item,
and anything skipped${state.skipped.length ? `: ${state.skipped.map((s) => `${s.step} (${s.reason})`).join('; ')}` : ' (nothing was skipped)'}.`
