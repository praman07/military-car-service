# Stage 12 · Browser QA and Visual Iteration

A passing build is not a passing design. QA means **looking at rendered screenshots and using the interface**, then fixing and looking again.

## 0. First run the built-in audit

`node .agent-design/bin/ad.mjs qa <file or URL>` writes screenshots at 390/768/1440 and a measured defect list to `design/qa/`. Then open the screenshots: the audit finds broken things, not dull things.

## 1. Further tools (verified on this machine 2026-12-27)

| Purpose | Command / tool | Notes |
| --- | --- | --- |
| Full-page screenshot at a viewport + console errors | `node <skills>/extract-taste/measure.mjs shot <url> <out.png> --w <width> --h <height> --full` | Uses Edge/Chrome headless. Verified on `https://` and `file:///` URLs (localhost dev servers are ordinary http URLs). Prints console errors |
| Interaction (click, type, hover, keyboard, dialogs) | Claude in Chrome / built-in browser MCP tools if connected (read their skills first); else `agent-browser` / `playwright-cli` after provenance check | If none are available, say interaction QA was code-review only |
| Static UI rules | 21st `check` with the changed files | Fix proven defects only |
| Accessibility | `fixing-accessibility` against changed files | Plus keyboard walk-through in the browser |
| Motion performance | `fixing-motion-performance` | Plus reduced-motion screenshot |

Start the app per its own scripts (e.g. `npm run dev` in `web/`), run it in the background, then capture.

`<skills>` is the folder given as `path` in `registries/skills.yaml`; it is optional.

## 2. Capture set

For each key route:

```bash
M="node <skills>/extract-taste/measure.mjs"
$M shot http://localhost:3000/<route> qa/<route>-1440.png --w 1440 --h 900 --full
$M shot http://localhost:3000/<route> qa/<route>-768.png  --w 768  --h 1024 --full
$M shot http://localhost:3000/<route> qa/<route>-390.png  --w 390  --h 844 --full
```

Add 360 and 1920 for layouts with fluid type or wide imagery. Save under `design/<slug>/qa/` (gitignored if large). **Open and read every image.**

## 3. What to inspect

| Area | Look for |
| --- | --- |
| Layout | Horizontal overflow, clipped text, collisions, orphaned elements, uneven gutters, broken grid at intermediate widths, sticky elements covering content |
| Hierarchy | One focal point per viewport; the primary CTA visible in the first viewport on mobile; headings scan as an outline |
| Typography | Measure ≤ ~70ch, no widows in headings, consistent scale, numerals tabular where compared, font actually loaded (not fallback) |
| Spacing & rhythm | Internal < external spacing; section rhythm varies intentionally; alignment to grid |
| Imagery | Sharpness, correct crops per breakpoint, no distortion, consistent grade, placeholders still marked |
| Direction fidelity | Compare against the direction board and `DESIGN.md`. Did generic defaults creep in during build? (`principles/visual-taste.md`) |
| States | Hover, active, focus-visible, disabled, loading, error, empty, success — exercise them |
| Motion | Timing matches spec, nothing janky, signature moment lands once, reduced-motion version correct |
| Accessibility | Keyboard order and visibility, contrast of real rendered pairs, labels, target sizes, zoom to 200% |
| Runtime | Console errors/warnings, failed network requests, broken links, layout shift on load, hydration warnings |

## 4. Defect log and iteration loop

Log each defect in `design/<slug>/06-critique.md`:

```
[High] /services @390 — package table overflows horizontally → users can't compare prices → switch to stacked rows below 640px → re-shot: fixed ✓
```

Severity: **High** blocks the primary journey, breaks layout, fails contrast/keyboard, or contradicts the direction badly. **Medium** visibly weakens quality or clarity. **Low** polish.

Loop: fix all High → re-capture affected routes/viewports → verify → then Medium → re-verify. A fix is only "done" after the new screenshot shows it. Stop when no High remains and Medium items are fixed or consciously deferred with a reason.

## 5. Report

List routes × viewports captured, defects found/fixed/deferred, tools that were unavailable, and the critique scores ([`../intelligence/decision-and-critique.md`](../intelligence/decision-and-critique.md)).
