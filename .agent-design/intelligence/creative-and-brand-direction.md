# Stages 5, 7, 8 · Creative Direction, Brand Identity, Art Direction

**Input:** `01-research.md`, `02-strategy.md`, Taste recall.
**Output:** `design/<slug>/03-directions.md` (directions + brand system), `04-art-direction.md` (asset plan), decision-log entries.
**Skills:** `frontend-design` (plan → critique pass), optional second lens, `better-typography`, `better-colors`. See [`../orchestrator/skill-routing.md`](../orchestrator/skill-routing.md). Taste rules: [`../principles/visual-taste.md`](../principles/visual-taste.md).

## 1. Stage 5 · Three genuinely different directions

### 1.1 Generate from strategy, not from style

Each direction starts from a different **strategic idea** (a different answer to "why choose us?") and derives its visuals from that idea. Ways to force real difference:

- Pick three different **central metaphors / worlds** drawn from the subject's own material culture (method example, a piano tuner: *the tuning chart* — measured intervals, precision; *the workshop bench* — felt, wire, hand craft; *the empty recital hall* — the instrument as it should sound). Never reuse an example as a direction.
- Vary at least **five of these eight axes** between any two directions: composition logic · type voice · colour logic (not just hue) · image language · graphic devices · density/whitespace · motion personality · interaction signature.
- At least one direction should push away from the category convention found in Stage 2; at least one should honour the trust conventions strongly. Never three variations of the same safe idea.

### 1.2 Direction spec (each)

Name · strategic idea (one sentence) · the feeling in 3 concrete phrases · composition logic · type system (families with reasons, scale character) · colour logic (roles, temperature, contrast, 4–6 values) · image language (subject, light, framing, treatment) · graphic language · motion personality · signature moment (the one memorable thing) · what it deliberately rejects · risks.

### 1.3 Distinctness test (must pass before scoring)

- Cover the names: can someone tell the three apart from their specs and boards alone? If two differ mainly in colour, replace one.
- Swap test: put a competitor's logo on each direction. If it still fits the competitor unchanged, it isn't differentiated.
- Default test: compare each direction with the AI-default list in `principles/visual-taste.md`. Any match must be justified by the strategy or removed.

### 1.4 Score and select

Score 1–5 with one line of evidence each:

| Criterion | Weight |
| --- | --- |
| Fit with positioning and business objective | 3 |
| Fit with user psychology (trust, anxieties, decision factors) | 3 |
| Differentiation vs. Stage 2 competitors | 2 |
| Memorability (signature moment strength) | 2 |
| Coherence (all axes tell one story) | 2 |
| Usability and conversion support | 2 |
| Feasibility (performance, accessibility, asset availability, budget) | 2 |

Pick the highest weighted score unless a feasibility veto applies. Record the winner, why the others lost, and what (if anything) is borrowed from a runner-up in the decision log. For T4, show rendered boards (Stage 6) at the checkpoint before deep implementation.

`data-dense` products: directions differ in navigation model, density, information display and feedback, not in mood.

## 2. Stage 7 · Brand identity system

Derive each item from the winning direction and cite the research reason.

| Element | Decide | Rules |
| --- | --- | --- |
| Personality | 3–4 traits + their excesses to avoid ("precise, not cold") | Traits must change design decisions |
| Voice | Sentence length, vocabulary, numerals, how claims are evidenced, CTA verbs | Use customer vocabulary from Stage 1 |
| Typography | Families (1–2), roles, scale ratio, weights, tracking, numeral style | Choose for the subject and reading task; avoid families you'd use on any project; check licence (open licence or client-owned); load ≤ 2 families, subset, `font-display: swap` |
| Colour | Roles (ground, surface, ink levels, line, accent, state), OKLCH values, light/dark need | Derived from domain materials and differentiation; body text ≥ 4.5:1, large text/UI ≥ 3:1; one accent role unless strategy needs more |
| Spacing philosophy | Dense/airy, base unit, section rhythm | Ties to the audience's reading mode |
| Shape language | Radii scale, edges, line weights, containment (cards vs. open layout) | Hierarchy decides containment, not habit |
| Iconography | Library or custom; stroke/fill; size grid | Matches shape language |
| Graphic elements | Devices that carry meaning (measurement marks, rules, grids, textures) | Every device encodes information or the metaphor |
| Image treatment | Grade, crop rules, aspect ratios, overlays, how people/products appear | Consistent light logic |
| Motion identity | Personality, timing family, easing family, signature motion | See `principles/motion-engineering.md` |
| Logo / wordmark | If none exists: typographic wordmark direction only, marked provisional | Never claim a finished logo without a designer pass |

## 3. Stage 8 · Art direction and asset plan

### 3.1 Inventory the slots

From the page architecture, list every visual slot: hero, service illustrations, process, gallery, team/place, icons, backgrounds, social/OG images. For each slot: purpose (which question it answers), required authenticity, aspect ratio(s), responsive crop.

### 3.2 Choose the technique per slot

| If the slot needs… | Use | Never |
| --- | --- | --- |
| Proof of real work, people or place | Real photography of the client's work (brief it) | AI or stock images presented as the client's work |
| Mood/atmosphere without factual claims | Commissioned or licensed photography; generated imagery only if clearly non-factual and licensed for use | Generic stock that a competitor could also use |
| Explaining a process or concept | SVG illustration / diagram in the brand's graphic language | Decorative blobs |
| Showing software | Real screenshots → `photographing-software` / `device-frames` | Fake UI |
| Product interaction / configurability | 3D (Three.js) **only if** the gate below passes | 3D as decoration |
| Texture, atmosphere, generative identity | CSS/SVG/canvas generative graphics; GLSL only if gate passes | Continuous GPU effects behind text |

**3D / shader gate** (all must hold): it carries the story better than an image would; there is a real model/asset; mobile performance budget is met (or a static fallback is served on low-power and reduced-motion); it does not block LCP; the team can maintain it.

### 3.3 Asset brief (per slot that needs creation)

```
Slot: Home hero · 16:9 desktop, 4:5 mobile crop (subject in the safe centre third)
Purpose: First impression — prove finish quality in 5 s
Subject & focal point: Hands seating a new string on a grand piano, window light raking across the pins
Camera: 85 mm feel, low angle, shallow depth of field on the edge of the panel
Light: Single linear softbox, hard falloff, no lens flare
Environment: Clean studio, charcoal floor, no visible branding
Grade: Neutral-cool, deep blacks lifted slightly, no teal-orange
Text-safe area: left 40 % at desktop
Authenticity: Must be the client's real work → photo shoot brief; placeholder until supplied, marked [confirm]
Licence/provenance: Client-owned
```

No image-generation tool in the session → deliver briefs + clearly marked placeholders (solid ground with the slot name, or a drawn SVG/CSS composition in the brand's language). Never present placeholders as final.

**Exit gate:** every slot has a technique, a reason, a brief or source, and a provenance note; nothing fake stands in for evidence.
