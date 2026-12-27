# Stage 6 · Moodboards and Visual Artifacts

**Rule:** a moodboard is a rendered image that you have looked at. A Markdown list of adjectives, colours or links is a *brief*, and must be called one.

**Output:** `references/<slug>/` (reference boards), `taste/<slug>/` (taste canvases), `design/<slug>/boards/*.html` + `*.png` (direction boards), optional 21st canvas link.

## 1. Three kinds of visual artifact — use the ones the task needs

| Artifact | Answers | Tool | When |
| --- | --- | --- | --- |
| **Reference board** | "What in the world already carries this quality?" | `find-references` | T3/T4, `art-direction-heavy` always |
| **Taste canvas** | "What exactly makes this one reference work, in code?" | `extract-taste` → `refine-taste` | When one reference is strong enough to learn values from |
| **Direction board** | "What would *our* direction look like?" — type specimen, palette in use, a composed hero, image language, a UI element, motion note | Self-built HTML → screenshot; or 21st `create` canvas | Every T4 direction; T3 when the direction changes |

Direction boards are the most important: they are **original** compositions, so they show the actual proposal rather than other people's work.

## 2. Reference board procedure (find-references)

Optional helper skills (`find-references`, `extract-taste`) may be installed outside this folder; `<skills>` below is their folder, listed as `path` in `registries/skills.yaml`. Without them, save screenshots and images into `references/<slug>/` by hand. Read the skill first. Tested commands and known behaviour on this machine (2026-12-27):

```bash
F="node <skills>/find-references/find.mjs"
# Windows: Edge is auto-detected; otherwise set CHROME_PATH to msedge.exe
$F batch plan.txt <tmp>          # plan lines:  kind | query-or-urls | phrase
$F pick <tmp> A3 B1 …            # returns picks with title, maker, link
$F board references/<slug>       # writes index.html + preview.png
```

| kind | Observed | Use |
| --- | --- | --- |
| `sites <url> <url>` | Works; captures may show cookie walls, blank lazy pages, or expired sites | Competitor/benchmark screenshots; discard bad captures |
| `museum <query>` | Works (9 results for "automobile") | Craft, material, object references |
| `gallery <page>` | Pulls every image on a page | Best route: find a strong page with WebSearch first, then `gallery` it |
| `commons <query>` | Returned 0 for 3 queries | Do not rely on it; retry once, then switch to `gallery` |

Search with **phrases about qualities**, not adjectives ("raking window light across worn brass and felt", not "premium"). Go far as well as near: other fields, other centuries. Pick 12–20 images; leave out stock and AI images; credit the maker. **Open `preview.png` and look at it** before calling it done. Boards hold other people's work: keep them local, never publish without the user's decision.

## 3. Direction board procedure (original artifact)

For each direction, write one self-contained HTML file `design/<slug>/boards/<direction>.html` (≈ 1440×1800), containing:

1. Name + strategic idea (one line)
2. **Type specimen** in the real fonts (load from an open-licence source such as Google Fonts or Fontsource): display line using real hero copy, body paragraph, numerals, the scale
3. **Palette in use** — colours as proportional bands and applied to a mini layout, with OKLCH/hex and role
4. **Composed hero** at reduced scale — real headline, real CTA, the layout logic, an image slot drawn in CSS/SVG in the direction's light and material (or a marked photo placeholder with its brief)
5. **Image language** — 3–4 crops/frames showing subject, light and treatment (references from the reference board may be shown *small, credited, local only*; generated images only if a generator exists and they are labelled)
6. **One UI element** (CTA, service card or booking step) with hover/focus state
7. **Graphic device and motion note** — the signature moment described in one line, optionally looping in CSS with reduced-motion fallback

Then render and look:

```bash
M="node <skills>/extract-taste/measure.mjs"
$M shot "file:///<abs-path>/boards/<direction>.html" boards/<direction>.png --w 1440 --h 900 --full
```

Read each PNG. Fix what reads badly (type too small, palette muddy, directions too similar) before showing anyone. Put the three PNGs side by side in `boards/index.html` for comparison, or publish to a 21st canvas (`create` with one board per direction, `variants: true`) when the user should comment.

## 4. Typography and colour exploration

- Try **at least two type candidates per direction** in the specimen before choosing; keep the loser in the decision log.
- Check contrast numerically (OKLCH lightness difference + WCAG ratio) for every ink/ground pair you plan to use.
- Show colours *applied* (text on ground, accent on surface), never only as swatches.

## 5. Provenance and licensing

| Asset | Rule |
| --- | --- |
| Reference images | Linked to source and maker; local only; never shipped in the product |
| Fonts | Open licence or client-licensed; record the licence in `DESIGN.md` |
| Generated images | Only if a generation tool exists; label as generated; never as evidence of real work |
| Screenshots of competitors | Research only; never reproduced in the product |

## 6. When tools are missing

| Missing | Do instead | Say in deliverable |
| --- | --- | --- |
| Browser (no Chromium/Edge) | Write the HTML boards; ask the user to open them, or describe that they are unrendered | "Boards written but not rendered/inspected" |
| Reference search | WebSearch for gallery pages, list links with what each shows | "Reference list, not a board" |
| Image generation | Briefs + drawn CSS/SVG compositions | "No generated imagery — briefs provided" |

**Exit gate:** at least one rendered PNG per direction exists and was inspected; reference boards (if made) have working source links; nothing labelled "moodboard" is text-only.
