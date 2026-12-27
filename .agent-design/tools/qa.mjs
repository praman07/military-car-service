// Rendered-page audit. Drives a locally installed Chrome/Edge over the DevTools protocol
// (no npm packages): screenshots at three widths plus measured defects with fixes.
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { rank, lint } from './lint.mjs'

export function findBrowser() {
  const env = process.env.CHROME_PATH
  if (env && existsSync(env)) return env
  const pf = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean)
  return [
    ...pf.flatMap((d) => [join(d, 'Google/Chrome/Application/chrome.exe'), join(d, 'Microsoft/Edge/Application/msedge.exe')]),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
  ].find(existsSync)
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function launch() {
  const exe = findBrowser()
  if (!exe) throw new Error('No Chrome/Edge found. Set CHROME_PATH. Visual QA cannot run; say so in your report.')
  const profile = mkdtempSync(join(tmpdir(), 'ad-qa-'))
  const child = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--disable-extensions', '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: 'ignore' })
  const portFile = join(profile, 'DevToolsActivePort')
  for (let i = 0; i < 200 && !existsSync(portFile); i++) await sleep(100)
  await sleep(100)
  if (!existsSync(portFile)) { child.kill(); throw new Error('Browser did not start') }
  const [port, path] = readFileSync(portFile, 'utf8').trim().split('\n')
  const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`)
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('DevTools connection failed')) })
  let id = 0
  const pending = new Map(), listeners = []
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data)
    if (msg.id && pending.has(msg.id)) {
      const { ok, no } = pending.get(msg.id); pending.delete(msg.id)
      msg.error ? no(new Error(msg.error.message)) : ok(msg.result)
    } else listeners.forEach((fn) => fn(msg))
  }
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => {
    pending.set(++id, { ok, no })
    ws.send(JSON.stringify({ id, method, params, sessionId }))
    setTimeout(() => { if (pending.delete(id)) no(new Error(`${method} timed out`)) }, 30000).unref()
  })
  let closed = false
  const close = async () => {
    if (closed) return
    closed = true
    await Promise.race([send('Browser.close').catch(() => {}), sleep(3000)])
    ws.close(); child.kill(); await sleep(300)
    try { rmSync(profile, { recursive: true, force: true }) } catch {}
  }
  return { send, on: (fn) => listeners.push(fn), close }
}

// Runs inside the page. Keep it self-contained.
function audit(width) {
  const out = []
  const add = (severity, rule, message, fix) => out.push({ severity, rule, message, fix })
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : el.classList.length ? '.' + el.classList[0] : '') + (el.textContent.trim() ? ` "${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 30)}"` : '')
  const list = (els) => [...new Set(els.map(name))].slice(0, 4).join('; ') + (els.length > 4 ? ` (+${els.length - 4} more)` : '')
  const all = [...document.body.querySelectorAll('*')]
  const visible = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' }
  const offscreen = (el) => { const r = el.getBoundingClientRect(); return r.right < 0 || r.bottom + scrollY < 0 }
  const opacity = (el) => { let o = 1; for (let n = el; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o }
  const scrollsX = (el) => { for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(n).overflowX)) return true; return false }

  const pageWidth = document.documentElement.scrollWidth
  if (pageWidth > width + 1) {
    const wide = all.filter((el) => visible(el) && el.getBoundingClientRect().right > width + 1 && !scrollsX(el))
    add('High', 'overflow', `Page scrolls sideways (${pageWidth}px wide in a ${width}px viewport): ${list(wide)}`, 'Use max-width:100%, minmax(0,1fr) grid columns, flex-wrap, or a scroll container for tables.')
  }

  const parse = (c) => { const x = document.createElement('canvas').getContext('2d'); x.canvas.width = x.canvas.height = 1; x.fillStyle = '#000'; x.fillStyle = c; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] }
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]))
  const lum = (c) => c.slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
  const background = (el) => {
    const layers = []
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n)
      if (s.backgroundImage !== 'none') return null
      const c = parse(s.backgroundColor)
      if (c[3] > 0) layers.push(c)
      if (c[3] >= 1) break
    }
    return layers.reverse().reduce((under, top) => over(top, under), [255, 255, 255])
  }
  const textEls = all.filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1) && visible(el) && !offscreen(el) && !el.closest('svg,script,style,noscript,option'))
  const low = [], unverifiable = [], tiny = [], long = [], hidden = []
  let worst = 99
  for (const el of textEls) {
    const s = getComputedStyle(el), size = parseFloat(s.fontSize)
    if (opacity(el) < 0.1) { if (!el.closest('[aria-hidden=true],[inert],[role=dialog],details:not([open])')) hidden.push(el); continue }
    if (size < 12) tiny.push(el)
    const bg = background(el)
    if (!bg) { unverifiable.push(el); continue }
    if (el.closest(':disabled,[aria-disabled=true]')) continue
    const fg = parse(s.color)
    const [a, b] = [lum(over([fg[0], fg[1], fg[2], fg[3] * opacity(el)], bg)), lum(bg)].sort((x, y) => y - x)
    const ratio = (a + 0.05) / (b + 0.05)
    const need = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5
    if (ratio < need - 0.05) { low.push(el); worst = Math.min(worst, ratio) }
    if (el.tagName === 'P' && el.textContent.length > 200 && el.getBoundingClientRect().width / size > 45) long.push(el)
  }
  if (low.length) add('High', 'contrast', `${low.length} text elements below WCAG AA (worst ${worst.toFixed(1)}:1): ${list(low)}`, 'Darken the text or lighten the ground; use --color-ink / --color-ink-muted.')
  if (unverifiable.length) add('Low', 'contrast-on-image', `Text over an image or gradient, contrast not measurable: ${list(unverifiable)}`, 'Look at the screenshot; add a solid backing if it is hard to read.')
  if (hidden.length) add('High', 'invisible-text', `Text still invisible after scrolling the whole page: ${list(hidden)}`, 'Content must be visible without JS animation; animate from visible, or make the reveal reliable.')
  if (tiny.length) add('Medium', 'tiny-text', `Text under 12px: ${list(tiny)}`, 'Raise to 12px minimum, 16px for reading.')
  if (long.length) add('Low', 'line-length', `Lines longer than ~90 characters: ${list(long)}`, 'Set max-width: 66ch on text.')

  const controls = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],summary')].filter((el) => visible(el) && !offscreen(el) && !el.closest('.skip,[inert]'))
  const inline = (el) => el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.parentElement && el.parentElement.textContent.trim().length > el.textContent.trim().length + 10
  const hit = (el) => (el.matches('input[type=checkbox],input[type=radio]') && el.closest('label')) || el
  const small = controls.filter((el) => { const r = hit(el).getBoundingClientRect(); return !inline(el) && (r.height < 24 || r.width < 24) })
  if (small.length) add(width < 500 ? 'High' : 'Medium', 'target-size', `Targets smaller than 24px: ${list(small)}`, 'Give links and buttons padding or min-height:44px.')
  const unnamed = controls.filter((el) => el.matches('a,button,[role=button]') && !((el.innerText ?? el.textContent ?? '').trim() || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.title || el.querySelector('img[alt]:not([alt=""]),svg title')))
  if (unnamed.length) add('High', 'no-name', `Controls with no accessible name: ${list(unnamed)}`, 'Add visible text or aria-label.')
  const unlabelled = controls.filter((el) => el.matches('input:not([type=submit]):not([type=button]),select,textarea') && !(el.labels?.length || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')))
  if (unlabelled.length) add('High', 'no-label', `Form fields with no label: ${list(unlabelled)}`, 'Add <label for="id"> (a placeholder is not a label).')
  const broken = [...document.images].filter((i) => i.complete && !i.naturalWidth)
  if (broken.length) add('High', 'broken-image', `Images that failed to load: ${broken.map((i) => i.getAttribute('src')).slice(0, 4).join(', ')}`, 'Fix the path or replace with inline SVG/CSS art marked as a placeholder.')
  const dead = [...document.querySelectorAll('a[href^="#"]')].filter((a) => a.getAttribute('href').length > 1 && !document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))))
  if (dead.length) add('Medium', 'dead-anchor', `In-page links with no target: ${list(dead)}`, 'Add the matching id or fix the href.')
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => +h.tagName[1])
  if (headings.filter((h) => h === 1).length !== 1) add('Medium', 'h1', `Page has ${headings.filter((h) => h === 1).length} h1 elements`, 'Use exactly one h1.')
  if (headings.some((h, i) => i && h > headings[i - 1] + 1)) add('Low', 'heading-order', 'Heading levels skip', 'Do not jump from h1 to h3.')

  const generic = /^(serif|sans-serif|monospace|system-ui|ui-.*|cursive|fantasy|-apple-system|BlinkMacSystemFont)$/i
  const ctx = document.createElement('canvas').getContext('2d')
  const measure = (font) => { ctx.font = font; return ctx.measureText('mmmmmmmmmmlliWAVE0123').width }
  const families = [...new Set([document.body, ...document.querySelectorAll('h1')].map((el) => getComputedStyle(el).fontFamily.split(',')[0].trim().replace(/["']/g, '')))]
  const missing = families.filter((f) => !generic.test(f) && ['serif', 'sans-serif', 'monospace'].every((g) => measure(`32px "${f}", ${g}`) === measure(`32px ${g}`)))
  if (missing.length) add('Medium', 'font-missing', `Font not loaded, showing a fallback: ${missing.join(', ')}`, 'Load it (e.g. a Google Fonts <link>) or choose an installed font.')
  if (width < 500) {
    const action = controls.some((el) => { const r = el.getBoundingClientRect(); return r.top + scrollY < innerHeight && (el.matches('button,input[type=submit]') || el.href?.startsWith('tel:') || parse(getComputedStyle(el).backgroundColor)[3] > 0) })
    if (!action && !document.querySelector('table')) add('Medium', 'first-action', 'No button-like action in the first mobile screen', 'Put the primary action above the fold or in a sticky bar.')
  }
  return out
}

// A hung browser must never hang the agent: every audit has a hard deadline.
export async function qa(target, { out = 'qa', widths = [390, 768, 1440], deadline = 150 } = {}) {
  let browser, timer
  const tooSlow = new Promise((_, no) => { timer = setTimeout(() => no(new Error(`QA did not finish within ${deadline}s. Re-run it once; if it fails again, record it with \`ad next --skip\`.`)), deadline * 1000) })
  try {
    return await Promise.race([inspect(target, out, widths, (b) => { browser = b }), tooSlow])
  } finally {
    clearTimeout(timer)
    await browser?.close()
  }
}

async function inspect(target, out, widths, opened) {
  const url = /^(https?|file):/.test(target) ? target : existsSync(target) ? pathToFileURL(resolve(target)).href : null
  if (!url) throw new Error(`Not found: ${target}`)
  mkdirSync(out, { recursive: true })
  const browser = await launch()
  opened(browser)
  const findings = [], shots = []
  // Source-level High defects (unfinished build, undefined variables…) a screenshot audit can miss.
  if (existsSync(target) && /\.html?$/i.test(target)) {
    for (const f of lint(readFileSync(target, 'utf8'), target)) if (f.severity === 'High') findings.push({ severity: 'High', rule: f.rule, message: f.message, fix: f.fix, width: 1440 })
  }
  {
    const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true })
    const send = (m, p) => browser.send(m, p, sessionId)
    const runtime = []
    let loaded = false
    browser.on((m) => {
      if (m.sessionId !== sessionId) return
      if (m.method === 'Page.loadEventFired') loaded = true
      if (m.method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: false }).catch(() => {})
      if (m.method === 'Runtime.exceptionThrown') runtime.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text)
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') runtime.push(m.params.args.map((a) => a.value ?? a.description).join(' '))
      if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/favicon/.test(m.params.entry.url || '')) runtime.push(`${m.params.entry.text} ${m.params.entry.url || ''}`)
    })
    await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable')
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text)
      return r.result.value
    }
    const open = async (width, height, reduced = false) => {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 })
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] })
      loaded = false
      await send('Page.navigate', { url })
      for (let i = 0; i < 150 && !loaded; i++) await sleep(100)
      await evaluate('document.fonts.ready.then(() => true)')
      await sleep(400)
      // Scroll through so lazy and reveal-on-scroll content gets its chance to appear.
      await evaluate(`(async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .6) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)) } await new Promise(r => setTimeout(r, 700)); scrollTo(0, 0); await new Promise(r => setTimeout(r, 300)) })()`)
    }
    for (const width of widths) {
      const height = width < 500 ? 844 : width < 1000 ? 1024 : 900
      runtime.length = 0
      await open(width, height)
      for (const f of await evaluate(`(${audit})(${width})`)) findings.push({ ...f, width })
      const metrics = await send('Page.getLayoutMetrics')
      const full = Math.min(Math.ceil(metrics.cssContentSize.height), 16000)
      const shot = async (file, clipHeight) => {
        const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: clipHeight, scale: 1 } })
        writeFileSync(join(out, file), Buffer.from(data, 'base64')); shots.push(file)
      }
      await shot(`${width}-first-screen.png`, height)
      await shot(`${width}-full.png`, full)
      for (const e of [...new Set(runtime)].slice(0, 5)) findings.push({ width, severity: 'High', rule: 'console', message: `Console/runtime error: ${e.slice(0, 200)}`, fix: 'Fix the script or the missing resource.' })
    }
    // Keyboard: tab through and confirm each stop looks different when focused.
    await open(1440, 900, true)
    const invisible = new Set()
    let stops = 0
    for (let i = 0; i < 30; i++) {
      for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
      const r = await evaluate(`(async () => { const el = document.activeElement; if (!el || el === document.body) return null; await new Promise(r => setTimeout(r, 30)); const pick = () => { const s = getComputedStyle(el); return [s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 ? s.outlineStyle + s.outlineColor : '', s.boxShadow, s.borderColor, s.backgroundColor, s.color, s.textDecorationLine].join('|') }; const on = pick(); el.blur(); await new Promise(r => setTimeout(r, 30)); const off = pick(); el.focus({ focusVisible: true }); return { seen: on !== off, label: el.tagName.toLowerCase() + ' ' + (el.innerText || el.name || el.id || '').trim().slice(0, 30) } })()`)
      if (!r) continue
      stops++
      if (!r.seen) invisible.add(r.label)
    }
    if (invisible.size) findings.push({ width: 1440, severity: 'High', rule: 'focus-invisible', message: `No visible focus on: ${[...invisible].slice(0, 5).join('; ')}`, fix: 'Add :focus-visible { outline: 2px solid; outline-offset: 3px }.' })
    if (!stops && (await evaluate(`document.querySelectorAll('a[href],button,input').length`))) findings.push({ width: 1440, severity: 'Medium', rule: 'keyboard', message: 'Tab never reached a control', fix: 'Check tabindex and hidden overlays.' })
    const moving = await evaluate(`document.getAnimations().filter(a => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length`)
    if (moving) findings.push({ width: 1440, severity: 'Medium', rule: 'reduced-motion', message: `${moving} looping animation(s) still run with reduced motion on`, fix: 'Disable them under prefers-reduced-motion: reduce.' })
  }
  // The same defect at several widths is one defect.
  const merged = new Map()
  for (const f of findings) {
    const key = `${f.rule}|${f.severity}`
    if (merged.has(key)) merged.get(key).widths.add(f.width)
    else merged.set(key, { ...f, widths: new Set([f.width]) })
  }
  const result = [...merged.values()].map(({ width, widths: w, ...f }) => ({ ...f, widths: [...w] })).sort((a, b) => rank[a.severity] - rank[b.severity])
  const count = (s) => result.filter((f) => f.severity === s).length
  const summary = { target, high: count('High'), medium: count('Medium'), low: count('Low'), widths, shots, findings: result }
  writeFileSync(join(out, 'report.json'), JSON.stringify(summary, null, 2))
  writeFileSync(join(out, 'report.md'), `# Rendered QA\n\n${summary.high} High, ${summary.medium} Medium, ${summary.low} Low\n\n${result.map((f) => `- [${f.severity}] **${f.rule}** @ ${f.widths.join('/')}px: ${f.message}\n  - fix: ${f.fix}`).join('\n') || 'No measured defects. Now LOOK at the screenshots: a clean audit is not a good design.'}\n\nScreenshots: ${shots.join(', ')}\n`)
  return summary
}
