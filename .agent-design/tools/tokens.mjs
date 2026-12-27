// Design-token generator. The model makes the creative choices (hues, temperature, ratio,
// typefaces); this does the arithmetic models get wrong: contrast, scale and spacing.

export function oklchToRgb(L, C, H) {
  const h = (H * Math.PI) / 180
  const a = C * Math.cos(h), b = C * Math.sin(h)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((x) => {
    const v = Math.min(1, Math.max(0, x))
    return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))
  })
}
const luminance = (rgb) => rgb.map((v) => v / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const hex = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('')

// Move lightness away from the backgrounds until every one of them reaches `min`.
function solve(L, C, H, backgrounds, min, direction) {
  for (let l = L; l >= 0 && l <= 1; l += direction * 0.005) {
    const rgb = oklchToRgb(l, C, H)
    if (backgrounds.every((bg) => contrast(rgb, bg) >= min)) return rgb
  }
  return direction < 0 ? [0, 0, 0] : [255, 255, 255]
}

export const DEFAULTS = {
  mode: 'light', hue: 80, chroma: 0.008, 'accent-hue': 250, 'accent-chroma': 0.13,
  ratio: 1.25, radius: 4, unit: 8, display: 'Georgia', body: 'system-ui', measure: 66,
}

export function makeTokens(input = {}) {
  const o = { ...DEFAULTS, ...input }
  for (const k of ['hue', 'chroma', 'accent-hue', 'accent-chroma', 'ratio', 'radius', 'unit', 'measure']) {
    o[k] = Number(o[k])
    if (!Number.isFinite(o[k])) throw new Error(`--${k} must be a number`)
  }
  if (!['light', 'dark'].includes(o.mode)) throw new Error('--mode must be light or dark')
  if (o.ratio < 1.067 || o.ratio > 1.618) throw new Error('--ratio must be between 1.067 and 1.618')
  const dark = o.mode === 'dark'
  const n = (L, k = 1) => oklchToRgb(L, o.chroma * k, o.hue)
  const ground = n(dark ? 0.17 : 0.975)
  const surface = n(dark ? 0.215 : 0.945)
  const bgs = [ground, surface]
  const dir = dark ? 1 : -1
  const accent = solve(dark ? 0.72 : 0.58, o['accent-chroma'], o['accent-hue'], bgs, 4.5, dir)
  const white = [255, 255, 255], black = [12, 12, 12]
  const colors = {
    ground, surface,
    ink: solve(dark ? 0.94 : 0.24, o.chroma, o.hue, bgs, 12, dir),
    'ink-muted': solve(dark ? 0.72 : 0.52, o.chroma, o.hue, bgs, 4.6, dir),
    line: n(dark ? 0.32 : 0.87),
    'line-strong': solve(dark ? 0.52 : 0.68, o.chroma, o.hue, bgs, 3, dir),
    accent,
    'accent-ink': contrast(white, accent) >= contrast(black, accent) ? white : black,
    danger: solve(dark ? 0.72 : 0.52, 0.17, 27, bgs, 4.5, dir),
    success: solve(dark ? 0.75 : 0.5, 0.12, 150, bgs, 4.5, dir),
    warning: solve(dark ? 0.8 : 0.52, 0.12, 75, bgs, 4.5, dir),
  }
  const fluid = (min, max) => `clamp(${(min / 16).toFixed(3)}rem, ${((min - ((max - min) / 1040) * 360) / 16).toFixed(3)}rem + ${(((max - min) / 1040) * 100).toFixed(3)}vw, ${(max / 16).toFixed(3)}rem)`
  // Steps grow by `ratio` on desktop and by a gentler ratio on phones so headlines still fit.
  const small = 1 + (o.ratio - 1) * 0.6
  const step = (i) => fluid(17 * small ** i, 18 * o.ratio ** i)
  const family = (name, fallback) => (/^(system-ui|serif|sans-serif|monospace|ui-[a-z-]+)$/.test(name) ? name : `"${name}", ${fallback}`)
  const u = o.unit
  const vars = [
    ...Object.entries(colors).map(([k, v]) => `--color-${k}: ${hex(v)};`),
    `--font-display: ${family(o.display, 'Georgia, serif')};`,
    `--font-body: ${family(o.body, 'system-ui, sans-serif')};`,
    `--text-small: 0.875rem;`,
    `--text-body: ${fluid(16, 18)};`,
    `--text-h3: ${step(1)};`, `--text-h2: ${step(3)};`, `--text-h1: ${step(5)};`,
    ...[1, 2, 3, 4, 6, 8].map((k) => `--space-${k}: ${(k * u) / 16}rem;`),
    `--space-section: ${fluid(u * 7, u * 16)};`,
    `--space-gutter: ${fluid(20, 64)};`,
    `--measure: ${o.measure}ch;`,
    `--radius: ${o.radius}px;`,
    `--ease: cubic-bezier(.2,.7,.2,1);`, `--duration: 180ms;`,
  ]
  const css = `:root {
  color-scheme: ${o.mode};
  ${vars.join('\n  ')}
}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--color-ground); color: var(--color-ink); font: 400 var(--text-body)/1.6 var(--font-body); }
h1, h2, h3 { font-family: var(--font-display); line-height: 1.1; text-wrap: balance; margin: 0 0 var(--space-3); overflow-wrap: break-word; }
h1 { font-size: var(--text-h1); } h2 { font-size: var(--text-h2); } h3 { font-size: var(--text-h3); }
p, li { max-width: var(--measure); text-wrap: pretty; }
img, svg, video { max-width: 100%; display: block; }
a { color: inherit; text-underline-offset: .18em; }
button, input, select, textarea { font: inherit; color: inherit; }
button, input, select, textarea, .button { min-height: 2.75rem; border-radius: var(--radius); }
input, select, textarea { width: 100%; padding: 0 var(--space-2); background: var(--color-ground); border: 1px solid var(--color-line-strong); }
textarea { padding: var(--space-2); }
input[type="checkbox"], input[type="radio"] { width: 1.5rem; min-height: 1.5rem; }
button, .button { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-1); padding: 0 var(--space-3); border: 1px solid var(--color-line-strong); background: transparent; cursor: pointer; text-decoration: none; transition: background-color var(--duration) var(--ease), border-color var(--duration) var(--ease); }
.button-primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }
:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 3px; }
.wrap { width: min(100% - 2 * var(--space-gutter), 80rem); margin-inline: auto; }
.section { padding-block: var(--space-section); }
.skip { position: absolute; left: -999rem; } .skip:focus { left: var(--space-2); top: var(--space-2); background: var(--color-ground); padding: var(--space-2); z-index: 100; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; } }
`
  const report = [
    ['ink on ground', colors.ink, ground], ['ink-muted on surface', colors['ink-muted'], surface],
    ['accent on ground', accent, ground], ['accent-ink on accent', colors['accent-ink'], accent],
  ].map(([label, a, b]) => `${label}: ${contrast(a, b).toFixed(1)}:1`)
  return { css, colors, report }
}
