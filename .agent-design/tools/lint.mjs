// Static checks over HTML / CSS / JSX / TSX. Catches what a model can fix without seeing the page:
// broken basics, invented proof, and the habits that make generated UI look generated.
// Heuristic on purpose: High = almost certainly wrong; Medium/Low = justify it or change it.

const hueOf = (r, g, b) => {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  if (d < 40) return null
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return (h * 60 + 360) % 360
}
function hues(text) {
  const out = []
  for (const m of text.matchAll(/#([0-9a-f]{6})\b/gi)) out.push(hueOf(...[0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16))))
  for (const m of text.matchAll(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/g)) out.push(hueOf(+m[1], +m[2], +m[3]))
  return out.filter((h) => h !== null)
}

export function lint(source, file = 'input') {
  const findings = []
  const isDoc = /<html[\s>]/i.test(source)
  const add = (severity, rule, message, fix, index) => findings.push({
    severity, rule, message, fix, file,
    line: index === undefined ? undefined : source.slice(0, index).split('\n').length,
  })
  const each = (re, fn) => { for (const m of source.matchAll(re)) fn(m) }
  const first = (re, severity, rule, message, fix) => { const m = re.exec(source); if (m) add(severity, rule, message, fix, m.index) }

  // Visible text only, so CSS and scripts don't trigger copy rules.
  const text = source.replace(/<(style|script)[\s\S]*?<\/\1>/gi, (s) => s.replace(/[^\n]/g, ' ')).replace(/<!--[\s\S]*?-->/g, (s) => s.replace(/[^\n]/g, ' '))
  const inText = (re, severity, rule, message, fix) => { const m = re.exec(text); if (m) add(severity, rule, `${message}: "${m[0].trim().slice(0, 60)}"`, fix, m.index) }

  if (isDoc) {
    if (!/<html[^>]*\slang=/i.test(source)) add('Medium', 'lang', 'No lang attribute on <html>', 'Add lang="en" (or the page language).')
    if (!/<meta[^>]+name=["']viewport/i.test(source)) add('High', 'viewport', 'No viewport meta tag', 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.')
    if (!/<title>\s*\S/i.test(source)) add('Medium', 'title', 'No page title', 'Add a descriptive <title>.')
    if (!/<main[\s>]/i.test(source)) add('Medium', 'landmark', 'No <main> landmark', 'Wrap the primary content in <main>.')
  }
  // Unfinished output: what a model leaves behind when it runs out of time or context.
  first(/<!--\s*[A-Z][A-Z0-9]*[-_][A-Z0-9_-]*\s*-->|(?:<!--|\/\*|\/\/)\s*(?:\.\.\.|…)?\s*(?:rest of|remaining|more) (?:the )?(?:content|sections?|code|styles?|page)\b/, 'High', 'unfinished', 'Unfinished build: a placeholder marker is still in the file', 'Write the missing part and delete the marker.')
  first(/<style data-ad-tokens>\s*<\/style>/, 'High', 'tokens-missing', 'Token block is empty', 'Run: node .agent-design/bin/ad.mjs tokens <your options> --into <this file>')
  if (isDoc && !/<link[^>]+rel=["']stylesheet["'](?![^>]*fonts\.)/i.test(source)) {
    const defined = new Set([...source.matchAll(/(--[\w-]+)\s*['"]?\s*[:,]/g)].map((m) => m[1]))
    const missing = [...new Set([...source.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)].map((m) => m[1]).filter((v) => !defined.has(v)))]
    if (missing.length) add('High', 'undefined-var', `CSS variables used but never defined: ${missing.slice(0, 6).join(', ')}`, 'Define them, or insert the tokens with ad tokens --into.')
  }
  each(/<img\b(?![^>]*\balt=)[^>]*>/gi, (m) => add('High', 'alt', 'Image without alt', 'Add alt text, or alt="" if decorative.', m.index))
  each(/<a\b[^>]*\bhref=["']#["'][^>]*>/gi, (m) => add('Medium', 'dead-link', 'Link goes nowhere (href="#")', 'Point it at a real section or page, or use a <button>.', m.index))
  each(/<(div|span)\b[^>]*\bon[Cc]lick=/g, (m) => add('High', 'click-div', 'Click handler on a non-interactive element', 'Use <button> or <a href> so keyboards can reach it.', m.index))
  if (/outline\s*:\s*(none|0)\b|\boutline-none\b/.test(source) && !/focus-visible/.test(source))
    first(/outline\s*:\s*(none|0)\b|\boutline-none\b/, 'High', 'focus', 'Focus outline removed with no replacement', 'Add a visible :focus-visible style.')
  if (/(transition|animation)\s*:|@keyframes|\banimate-[a-z]/.test(source) && !/prefers-reduced-motion|reducedMotion|motion-(safe|reduce)/.test(source))
    add('Medium', 'reduced-motion', 'Motion with no reduced-motion handling', 'Add @media (prefers-reduced-motion: reduce) rules.')
  first(/transition\s*:\s*all\b|\btransition-all\b/, 'Low', 'transition-all', 'transition: all', 'List only the properties that change.')
  first(/100vh\b/, 'Low', 'vh', '100vh jumps on mobile browsers', 'Use 100svh or min-height with svh.')

  inText(/\blorem ipsum\b|\bdolor sit amet\b/i, 'High', 'lorem', 'Placeholder text', 'Write real copy.')
  inText(/>[^<]*(\b(TODO|TBD|FIXME)\b|Your (Company|Name|Headline|Logo|Brand) Here\b|Company Name Here\b)[^<]*/i, 'High', 'placeholder', 'Unfinished placeholder', 'Replace it, or mark a missing client fact as [confirm].')
  const marked = /\[confirm|\bsample\b|\bplaceholder\b|\bexample\b|\billustrative\b|\bdemo data\b/i.test(text)
  inText(/★{3,}|\b\d(\.\d)?\s*\/\s*5\b|\b\d[\d,]*\+?\s*(happy |satisfied )?(clients|customers|reviews|projects|cars|guests)\b|\b\d{2,3}%\s*(satisfaction|uptime|accuracy|of (customers|clients))|\btrusted by\b|\baward[- ]winning\b/i,
    marked ? 'Medium' : 'High', 'invented-proof', 'Claim that looks invented', 'Remove it, or keep it only if the client supplied it; otherwise mark it [confirm].')
  inText(/\b(elevate|unlock|unleash|seamless(ly)?|next[- ]level|revolutioni[sz]e|supercharge|empower(ing)?|game[- ]chang\w+|cutting[- ]edge|world[- ]class)\b/i, 'Medium', 'filler-copy', 'Generic marketing filler', 'Say the concrete thing the customer gets.')
  inText(/[\u{1F300}-\u{1FAFF}]/u, 'Medium', 'emoji-icon', 'Emoji used as UI or icon', 'Use a consistent SVG icon set, or no icon.')
  if ((text.match(/→/g) || []).length > 2) add('Low', 'arrows', 'Arrow appended to many labels', 'Keep at most one.')

  each(/(linear|radial|conic)-gradient\(((?:[^()]|\([^()]*\))*)\)/gi, (m) => {
    if (hues(m[2]).filter((h) => h >= 235 && h <= 325).length >= 1)
      add('Medium', 'purple-gradient', 'Blue-violet/purple gradient, the most common generated-UI default', 'Derive colour from the subject, or justify it in the direction notes.', m.index)
  })
  first(/bg-gradient-to-\w+[^"']*(from|to)-(purple|violet|indigo|fuchsia)-/, 'Medium', 'purple-gradient', 'Purple gradient default', 'Derive colour from the subject.')
  first(/background-clip\s*:\s*text|\bbg-clip-text\b/, 'Medium', 'gradient-text', 'Gradient text', 'Use solid ink; get emphasis from scale or weight.')
  if ((source.match(/backdrop-filter|\bbackdrop-blur/g) || []).length > 1) add('Low', 'glass', 'Repeated glass/blur layers', 'Keep one at most; use solid surfaces.')
  const families = new Set([...source.matchAll(/fonts\.googleapis\.com\/css2?\?([^"')]+)/g)].flatMap((m) => [...m[1].matchAll(/family=([^:&]+)/g)].map((f) => f[1])))
  if (families.size > 3) add('Medium', 'fonts', `${families.size} web font families`, 'Use one or two, plus a mono only for data.')
  if ((source.match(/text-transform\s*:\s*uppercase|\buppercase\b(?=[^>]*tracking)/g) || []).length > 3) add('Low', 'eyebrows', 'Many tracked uppercase labels', 'Keep labels that carry information; drop decorative eyebrows.')
  each(/font-size\s*:\s*(\d+(?:\.\d+)?)px/g, (m) => { if (+m[1] < 12) add('Medium', 'tiny-text', `${m[1]}px text`, 'Use at least 12px; 16px for reading.', m.index) })

  return findings
}

export const rank = { High: 0, Medium: 1, Low: 2 }
export const format = (findings) => [...findings].sort((a, b) => rank[a.severity] - rank[b.severity])
  .map((f) => `[${f.severity}] ${f.rule}${f.line ? ` (${f.file}:${f.line})` : ''}: ${f.message}\n    fix: ${f.fix}`).join('\n')
