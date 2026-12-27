#!/usr/bin/env node
// Benchmark runner. Node 22+, no dependencies.
//
//   node .agent-design/benchmarks/bench.mjs run <benchId> --arm baseline|system \
//        --agent opencode|claude --model <model> --out <dir outside the repo>
//
// Each run gets a fresh, empty sandbox. The prompt is IDENTICAL in both arms; the
// only difference is that the "system" arm has .agent-design/ installed into the
// sandbox by install.mjs, exactly as a real project would.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { spawnSync, spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const system = resolve(here, '..')
const { benchmarks, delivery } = JSON.parse(readFileSync(join(here, 'briefs.json'), 'utf8'))

// npm installs a .cmd shim on Windows, which spawn() cannot run without a shell (and a shell
// would mangle the prompt). Follow the shim to the real executable.
function binary(name) {
  const override = process.env[`${name.toUpperCase()}_BIN`]
  if (override) return override
  if (process.platform !== 'win32') return name
  const found = (spawnSync('where', [name], { encoding: 'utf8' }).stdout || '').split(/\r?\n/).filter(Boolean)
  const exe = found.find((p) => p.endsWith('.exe'))
  if (exe) return exe
  for (const shim of found.filter((p) => p.endsWith('.cmd'))) {
    const m = readFileSync(shim, 'utf8').match(/"%dp0%\\([^"]+\.exe)"/)
    if (m) return join(dirname(shim), m[1])
  }
  return name
}

const [cmd, id, ...rest] = process.argv.slice(2)
const opt = Object.fromEntries(rest.join('\n').split(/^--/m).filter(Boolean).map((s) => s.trim().split('\n')))

if (cmd !== 'run') { console.log('usage: bench.mjs run <id> --arm baseline|system --agent opencode|claude --model <m> --out <dir>'); process.exit(2) }
const bench = benchmarks.find((b) => b.id === id)
if (!bench) { console.error(`unknown benchmark ${id}. Known: ${benchmarks.map((b) => b.id).join(', ')}`); process.exit(2) }
const { arm = 'system', agent = 'opencode', model, out, timeout = '1500' } = opt
if (!model || !out) { console.error('--model and --out are required'); process.exit(2) }

const dir = resolve(out, `${id}__${arm}__${agent}-${model.replace(/[^\w.-]+/g, '_')}`)
if (existsSync(dir) && readdirSync(dir).length) { console.error(`sandbox not empty, refusing to reuse: ${dir}`); process.exit(2) }
mkdirSync(dir, { recursive: true })
if (bench.fixture) copyFileSync(join(here, bench.fixture), join(dir, 'existing.html'))

if (arm === 'system') {
  const r = spawnSync(process.execPath, [join(system, 'install.mjs'), dir], { encoding: 'utf8' })
  if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1) }
}

const prompt = `${bench.brief}\n\n${delivery}`
const started = Date.now()
let command, args
if (agent === 'opencode') {
  // Deny-by-default sandbox: no shell except the system's own scripts, nothing outside the folder, no web fetch.
  writeFileSync(join(dir, 'opencode.json'), JSON.stringify({
    $schema: 'https://opencode.ai/config.json',
    permissions: [
      { action: 'shell', resource: '*', effect: 'deny' },
      ...(arm === 'system' ? [{ action: 'shell', resource: 'node .agent-design/*', effect: 'allow' }] : []),
      { action: 'external_directory', resource: '*', effect: 'deny' },
      { action: 'webfetch', resource: '*', effect: 'deny' },
    ],
  }, null, 2))
  command = binary('opencode')
  args = ['run', '--standalone', '--auto', '-m', model, prompt]
} else if (agent === 'claude') {
  command = binary('claude')
  args = ['-p', prompt, '--model', model, '--permission-mode', 'acceptEdits', '--allowedTools', 'Read,Write,Edit,Glob,Grep,Bash(node .agent-design/*)']
} else { console.error(`unknown agent ${agent}`); process.exit(2) }

const log = []
const child = spawn(command, args, { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'], shell: false })
child.on('error', (e) => { console.error(`could not start ${command}: ${e.message}`); process.exit(1) })
child.stdout.on('data', (d) => log.push(d))
child.stderr.on('data', (d) => log.push(d))
const timer = setTimeout(() => { log.push(Buffer.from('\n[bench] TIMEOUT\n')); child.kill() }, Number(timeout) * 1000)
child.on('close', (code) => {
  clearTimeout(timer)
  writeFileSync(join(dir, 'agent.log'), Buffer.concat(log))
  const result = { id, arm, agent, model, seconds: Math.round((Date.now() - started) / 1000), exit: code, produced: existsSync(join(dir, 'index.html')) }
  writeFileSync(join(dir, 'run.json'), JSON.stringify(result, null, 2))
  console.log(JSON.stringify(result))
})
