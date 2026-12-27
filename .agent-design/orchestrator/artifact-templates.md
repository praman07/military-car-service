# Artifact Templates

All run artifacts live in `design/<slug>/` at the repository root (create it on first use). `DESIGN.md` lives at the app root. Fill only what the tier requires; delete headings you don't use instead of leaving them empty. Every claim carries an evidence tag (Verified / Observation / Inference / Hypothesis+confidence).

```
design/<slug>/
  00-brief.md          tier, signals, tools available, assumptions, needs-confirmation list
  01-research.md       Stages 1–3
  02-strategy.md       Stage 4
  03-directions.md     Stages 5 + 7
  04-art-direction.md  Stage 8
  05-architecture.md   Stage 9 page compositions (DESIGN.md holds the system)
  06-critique.md       Stage 12 defects + lens scores
  decisions.md         decision log (all stages)
  boards/              direction boards: *.html + *.png
  qa/                  screenshots
references/<slug>/     find-references boards (local only)
taste/<slug>/          extract-taste canvases
```

## 00-brief.md

```markdown
# Brief — <business>
Request (verbatim):
Tier: T_ · Signals: … · Reason:
Stages running / skipped (why):
Tools available: web search ✓/✗ · browser screenshots ✓/✗ · reference search ✓/✗ · 21st ✓/✗ · image generation ✓/✗
Assumptions (Hypothesis, confidence):
Needs client confirmation:
```

## 01-research.md

```markdown
# Research — <business>
## Business            offer, model, market, maturity, objective, constraints, vocabulary (tagged)
## Market              competitor table (URL, tier, positioning quote, CTA, proof, identity, strength, weakness)
### Conventions        (Observation, n of N)
### Gaps
### Differentiation opportunities (testable statements)
## Decision model      per segment: trigger, JTBD, outcome, anxieties, objections, trust requirements, ranked factors, barrier
## Journey             step → question → answer on site → evidence type
## Sources             numbered links
## Confidence & gaps   what is thin, what to validate
```

## 02-strategy.md

```markdown
# Strategy
## Positioning statement
## Value proposition    promise → 3 reasons → proof type each
## Objection map        objection → answer → where on site
## Experience principles (each with what it rules out)
## Sitemap              page — objective — primary action
## Journeys & conversion model
## Page architecture    per page: numbered sections (purpose · content · proof · exit action)
## Voice & key copy     hero, CTA, section headings
```

## 03-directions.md

```markdown
# Directions
## A · <name>   strategic idea · feelings · composition · type · colour · image · graphics · motion · signature · rejects · risks · board: boards/a.png
## B · …
## C · …
## Distinctness test    results
## Scores               weighted table + one line of evidence per score
## Selected             winner, why, what was borrowed (→ decisions.md D-xx)
## Brand system         personality, voice, type, colour, spacing, shape, icons, graphics, image treatment, motion identity
```

## 04-art-direction.md

```markdown
# Art direction
| Slot | Purpose | Technique | Why | Authenticity | Ratio/crops | Brief/source | Provenance |
## Briefs   (one block per created asset)
```

## 05-architecture.md

```markdown
# Page compositions
## <Page> — objective, primary action
### Section n — role · pattern (why) · desktop wireframe · mobile wireframe · focal point
```

## 06-critique.md

```markdown
# Critique — round n (date) · method: independent subagents | sequential lenses
## Captures   routes × viewports, tool used
## Findings   [Severity] Lens · Area — Defect → Impact → Correction → Verification
## Scores     lens: score — evidence
## Deferred   item — reason (e.g. needs client photography)
```
