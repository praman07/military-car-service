#!/usr/bin/env node
// One entry point for every agent. Node 22+, no dependencies.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { start, next } from '../tools/flow.mjs'
import { makeTokens, DEFAULTS } from '../tools/tokens.mjs'
import { lint, format } from '../tools/lint.mjs'
import { qa, findBrowser } from '../tools/qa.mjs'

const HELP = `ad — design workflow
  start "<request>" [--tier quick|page|full] [--target index.html|http://localhost:3000] [--force]
  next  [--skip "reason"]        check the current step, print the next one
  tokens [--mode light|dark --hue --chroma --accent-hue --accent-chroma --ratio --radius --unit --display --body]
         [--out tokens.css | --into index.html]
  lint <file|dir>…               static checks
  qa <file|url> [--out design/qa] rendered audit + screenshots at 390/768/1440
  doctor                         what this machine can do`

const argv = process.argv.slice(2)
const command = argv.shift()
const flags = {}, rest = []
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) { rest.push(argv[i]); continue }
  const [k, inline] = argv[i].slice(2).split(/=(.*)/s)
  flags[k] = inline ?? (argv[i + 1] === undefined || argv[i + 1].startsWith('--') ? true : argv[++i])
}

function sources(path) {
  if (!statSync(path).isDirectory()) return [path]
  return readdirSync(path).filter((n) => !/^(node_modules|\.|design$|dist$|build$|out$)/.test(n)).flatMap((n) => sources(join(path, n)))
    .filter((f) => ['.html', '.css', '.jsx', '.tsx', '.vue', '.svelte'].includes(extname(f)))
}

try {
  if (command === 'start') console.log(start(rest.join(' '), flags))
  else if (command === 'next') { const r = next(flags); console.log(r.text); process.exitCode = r.ok ? 0 : 1 }
  else if (command === 'tokens') {
    const unknown = Object.keys(flags).filter((k) => !(k in DEFAULTS) && !['out', 'into'].includes(k))
    if (unknown.length) throw new Error(`unknown option --${unknown[0]}. Options: ${Object.keys(DEFAULTS).join(', ')}, out, into`)
    const { css, report } = makeTokens(Object.fromEntries(Object.entries(flags).filter(([k]) => k in DEFAULTS)))
    if (flags.into) {
      const html = readFileSync(flags.into, 'utf8')
      const tag = /<style data-ad-tokens>[\s\S]*?<\/style>/
      if (!tag.test(html)) throw new Error(`${flags.into} has no <style data-ad-tokens></style> in <head>; add it first`)
      writeFileSync(flags.into, html.replace(tag, () => `<style data-ad-tokens>\n${css}</style>`))
    } else if (flags.out) writeFileSync(flags.out, css)
    else console.log(css)
    console.error(`contrast: ${report.join(' · ')}`)
  } else if (command === 'lint') {
    if (!rest.length) throw new Error('lint needs a file or directory')
    const findings = rest.flatMap((p) => sources(p)).flatMap((f) => lint(readFileSync(f, 'utf8'), f))
    console.log(findings.length ? format(findings) : 'No lint findings.')
    process.exitCode = findings.some((f) => f.severity === 'High') ? 1 : 0
  } else if (command === 'qa') {
    if (!rest[0]) throw new Error('qa needs a file or URL')
    const r = await qa(rest[0], { out: flags.out || join('design', 'qa') })
    console.log(readFileSync(join(flags.out || join('design', 'qa'), 'report.md'), 'utf8'))
    process.exitCode = r.high ? 1 : 0
  } else if (command === 'doctor') {
    const node = Number(process.versions.node.split('.')[0])
    console.log(`node ${process.versions.node} ${node >= 22 ? 'ok' : '— qa needs 22+'}\nbrowser ${findBrowser() || 'NOT FOUND — visual QA unavailable (set CHROME_PATH)'}\nworkflow ${existsSync('design/run.json') ? 'run in progress' : 'no run yet'}`)
  } else console.log(HELP)
} catch (e) {
  console.error(`error: ${e.message}`)
  process.exitCode = 2
}
