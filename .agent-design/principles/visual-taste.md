# Visual Taste and Anti-Default Rules

Used by Stage 5 (directions), Stage 9 (layout) and Stage 12 (critique). Merges the anti-AI-slop reference from the legacy `design-engineering-orchestrator/` and the calibration list in `frontend-design`.

## 1. The core rule

Nothing is forbidden; **everything must be chosen.** A pattern is a *default* when it would appear regardless of the subject. Defaults are allowed only when the decision log gives a subject-specific reason.

Test any choice by asking: *Would I have produced this for a completely different business?* If yes, it's a default — justify it or replace it.

## 2. Known defaults of generated design (check every direction and every render)

**Palettes and grounds**
- Warm cream ground (≈ #F4F1EA) + high-contrast serif + terracotta/clay accent (≈ #D97757)
- Near-black ground with one acid-green, vermilion, gold or purple accent
- Purple/blue/neon gradients, gradient washes as decoration, glow as the primary affordance

**Structure**
- Identical rounded cards for every section; one radius on everything; the same soft grey shadow under each
- Bento grids for content that isn't a set of unequal peers
- Centred hero: big headline, sub-line, two buttons, product screenshot or floating shapes — on every page type
- Big number + small label stat rows with no source
- Broadsheet layout: hairline rules, zero radius, dense columns — used without an editorial reason

**Typography and chrome**
- One word in a headline italicised/coloured/bolded for "accent"
- Tracked ALL-CAPS eyebrow above every heading; monospace for small labels by habit
- Meta strings joined with middle dots (A · B · C); "WORD — fragment" labels
- `→` appended to every link/button; numbered markers (01/02/03) on content that isn't a sequence

**Motion and effects**
- Fade-and-slide-up on every section; hover lift on every card
- Glassmorphism, floating blobs, noise overlays, random particles without meaning
- Parallax and scroll-jacking as a substitute for composition

**Imagery and copy**
- Generic stock (handshakes, laptops, smiling teams) or AI imagery presented as real
- Copy: "Elevate", "Unlock", "Seamless", "Next-level", "Your journey", triads of adjectives, unverified superlatives

## 3. What good looks like instead

- **Typography carries personality.** One or two families chosen for the subject; real scale contrast; type used as image when the concept supports it.
- **Whitespace is a material.** Restraint makes the one bold element land. Spend boldness in one place per page.
- **Structure encodes information.** Borders, numbers, labels and rules appear because the content has that structure.
- **Composition varies with meaning.** Section layouts differ because their content differs.
- **Imagery is evidence or atmosphere, never filler.** Each image answers a question in the journey.
- **Rhythm.** Alternate density, scale and ground; avoid uniform section heights and uniform spacing everywhere.
- **Detail.** Optical alignment, consistent concentric radii, tabular numerals for figures, balanced headings, honest states.
- **Remove one accessory** before shipping: cut the least necessary decoration.

## 4. Copy rules

Plain, specific, in the customer's vocabulary. Lead with the outcome or the evidence. Active verbs on CTAs that describe what happens next ("Book an inspection", not "Get started"). Numbers only when sourced or marked `[confirm]`. Every sentence must survive the question "so what?".

## 5. Taste memory

Use 21st `taste_recall` and existing `taste/` canvases as evidence of the user's preferences (e.g. `taste/vibrant-design/decisions.md` records preferences for restrained motion, single accent, no blue-tinted shadows). They inform but don't override the brief for a different business.
