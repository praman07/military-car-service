# Stages 1–3 · Business, Market and User Intelligence

**Purpose:** replace generic assumptions with evidence before any visual decision.
**Runs at:** T3 (medium depth) and T4 (full depth). T2 reads the existing `01-research.md` if one exists. T0–T1 skip.
**Output:** `design/<slug>/01-research.md` (template in [`../orchestrator/artifact-templates.md`](../orchestrator/artifact-templates.md)).
**Tools:** WebSearch, competitor pages, screenshots (`find-references sites` / `measure.mjs shot`), 21st `find` for software patterns. See [`../orchestrator/skill-routing.md`](../orchestrator/skill-routing.md).

## 1. Evidence discipline (applies to every claim in every artifact)

| Tag | Meaning | Example |
| --- | --- | --- |
| **Verified** | Seen directly: client input, repo, an official page, a live competitor URL (link it) | "Competitor X lists a basic service from £45 — [link]" |
| **Observation** | A pattern across several verified examples (say how many) | "4 of 6 London studios lead with a gallery of finished cars" |
| **Inference** | Reasoned from verified facts; show the chain | "Prices are rarely shown → buyers expect a quote step → booking form must feel low-commitment" |
| **Hypothesis** | Assumption to be tested; give confidence `high/med/low` and how to validate | "Owners of £60k+ cars value insurance and process proof over speed (med) — validate via reviews" |

Never fabricate statistics, reviews, quotes, prices, certifications or competitor names. Marketplace and directory listings are self-reported: treat their claims as Observation at best. When search results are thin, say so and lower confidence; do not pad.

## 2. Stage 1 · Understand the business

Derive from the brief, then research what the brief doesn't say. Answer each briefly with a tag:

1. **Offer** — what is sold, at what tiers, and which offer drives margin (often not the headline one).
2. **Model** — how money is made: one-off, packages, subscription, retainers, upsells, B2B contracts.
3. **Market & geography** — where customers are, local vs. national, mobile vs. fixed location.
4. **Maturity** — new / established / repositioning. Changes how much proof exists.
5. **Positioning hypothesis** — price tier and the one reason to choose them (to be tested in Stage 2).
6. **Primary business objective of the site** — book, enquire, buy, sign up, demo, recruit. One primary, ≤ 2 secondary.
7. **Constraints** — regulation, licences, insurance, accessibility law, brand assets that already exist.
8. **Vocabulary** — words customers actually use (from reviews, forums, competitor FAQs), versus trade jargon.

Unknown private facts → Hypothesis + add to "Needs client confirmation".

## 3. Stage 2 · Industry and competitor research

**Search plan (write it before searching; run searches in parallel):**
- Direct competitors in the same market (`<service> <city>`), premium tier (`best`, `luxury`, brand names of top suppliers/certifications), emerging (newer studios, DTC brands), and indirect substitutes (DIY products, dealers, mobile services, in-house).
- At least one **outside-category benchmark** whose experience the audience already values (e.g. a watch service desk for a bike workshop; an airline check-in flow for a clinic). This is where differentiation ideas come from.
- `new-business` signal: no local competitors online → use adjacent markets and other cities; say so.

**Per competitor (T4 ≥ 5, T3 ≥ 3), record:** URL · tier · positioning line (quote it) · primary CTA and conversion path · proof used (reviews, certs, before/after, process) · visual identity (type, colour, photography style) · one thing they do well · one weakness. Screenshot the hero and one inner page; look at the screenshots — discard consent walls or broken captures and note them.

**Synthesise into three lists:**
1. **Category conventions** — what nearly everyone does (Observation with counts). Conventions that carry trust are *kept*; conventions that are merely habit are *opportunities*.
2. **Gaps** — what customers need that nobody shows well (from reviews, forums, competitor weaknesses).
3. **Differentiation opportunities** — 3–5 concrete, testable statements: "Show the process as evidence (the written condition report) where competitors show only finished work."

Do not copy: a competitor's strength becomes a requirement to beat, not a layout to reuse.

## 4. Stage 3 · User psychology and decision model

Build **decision models**, not personas. No invented names, ages, hobbies or stock-photo biographies.

For each meaningful segment (usually 2–3; distinguished by *situation and motivation*, not demographics):

| Field | Question |
| --- | --- |
| Trigger | What just happened that made them search? (new car, lease return, sale prep, damage, event) |
| Job to be done | "When I ___, I want to ___, so I can ___." |
| Desired outcome | What success looks/feels like to them |
| Anxieties & perceived risk | Damage to an expensive asset, being overcharged, unreliable small business, time lost |
| Objections | Price, proof of skill, insurance, location/logistics, time, "is it worth it vs. a cheaper option" |
| Trust requirements | What evidence removes each anxiety (named products, warranties, process transparency, reviews with photos, insurance, credentials) |
| Decision factors (ranked) | e.g. proof of quality > trust in handling > convenience > price |
| Information needs by step | What they need to see at discovery → evaluation → commitment |
| Conversion barrier | The single most likely reason they leave without acting |

Then map the **journey** for the primary segment: Discovery → First impression (5 seconds) → Understanding → Credibility → Comparison → Objection handling → Action → After action. For each step: what they ask, what the site must answer, and the evidence type that answers it.

**Sources for psychology, in order:** client input → public reviews of competitors (best signal: what people praise and complain about) → forums/communities → industry publications → inference. Tag accordingly.

## 5. Depth control

| Tier | Stage 1 | Stage 2 | Stage 3 |
| --- | --- | --- | --- |
| T3 | Short; confirm existing positioning | 3 competitors + 1 benchmark | 1–2 segments, objections + trust map |
| T4 | Full | 5–8 competitors + 1–2 benchmarks, conventions/gaps/opportunities | 2–3 segments, full table + journey |
| T4 `data-dense` | Full, plus user roles and tasks | Competitor *products* (screens, flows) via 21st `find` | Roles × top tasks × frequency × error cost instead of purchase journey |

**Exit gate:** someone who has never heard of the business can read `01-research.md` and state who it serves, why those people choose a provider, what worries them, and where this business can be distinctive — with sources.
