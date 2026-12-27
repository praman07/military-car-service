# Stage 4 · Experience and Product Strategy

**Purpose:** turn research into decisions about what the experience must do, before deciding how it looks.
**Input:** `01-research.md` (or, at T2, the existing `DESIGN.md` + the page request).
**Output:** `design/<slug>/02-strategy.md`.
**Rule:** every item below cites the research finding it answers (`→ R:` plus the finding). An item with no reason gets cut.

## 1. Positioning and value proposition

- **Positioning statement:** For `<segment>` who `<trigger/job>`, `<business>` is the `<category frame>` that `<key benefit>`, unlike `<main alternative>`, because `<proof>`.
- **Value proposition hierarchy:** 1 primary promise, 3 supporting reasons, each paired with its proof type.
- **Messaging pillars → objection map:** each top objection from Stage 3 gets a named answer and a place on the site where it is answered.

## 2. Experience principles (3–5)

Specific, testable, and tied to the brand and audience. Each principle says what it rules out.
- Good: "Evidence over adjectives — every quality claim sits next to a photo, measurement or named product. Rules out: unverified superlatives, stock imagery."
- Bad: "Clean and modern."

## 3. Information architecture

1. List the content inventory the business really needs (services, packages, process, gallery/work, pricing approach, about/credentials, FAQs, booking/contact, legal).
2. Group by user questions, not by org chart.
3. Produce a **sitemap** (indented list) with page objective + primary action for each page.
4. Choose the depth: one long page vs. multi-page. Default to multi-page when services differ materially or SEO per service matters; single page when the offer is narrow and the journey is short. State the reason.
5. Navigation strategy: primary nav ≤ 6 items, persistent primary CTA when the objective is booking/enquiry, mobile pattern (bottom bar vs. menu) chosen from the journey.

`data-dense` products replace the sitemap with: object model (entities and relations), primary navigation by task frequency, screen inventory, and the critical task flows with error states.

## 4. Journeys and conversion model

- **Primary journey:** the shortest path from landing to the primary action, written as steps with the question answered at each step.
- **Secondary journeys:** returning customer, comparison shopper, referral visitor (only those research supports).
- **Conversion model:** what the primary action actually is (instant booking, quote request, call, consultation); fields required and why each one is needed; commitment level matched to perceived risk (high-ticket services → low-commitment first step, e.g. "Request an inspection" before "Book £1,200 package").
- **Calls to action:** one primary verb per page; secondary CTAs only for real alternative intents.
- **Trust mechanisms:** where each proof type appears relative to the decision it supports (proof is placed just before the ask, not in a distant "testimonials" ghetto).

## 5. Page architecture (for each key page)

For each page, a numbered **section sequence** where each section has: purpose (which question it answers) · content (real, from research or marked `[confirm]`) · proof element · exit action. This is a narrative, not a layout. Layout comes in Stage 9.

Check the sequence against the journey: does every step's question get answered before the ask? Is anything there only because "websites have it"? Remove it.

## 6. Content strategy

- Voice rules derived from the audience (Stage 3 vocabulary): sentence length, jargon policy, how numbers and prices are shown.
- Real copy for the hero, primary CTA and each section heading. Write it now; copy changes layout.
- Content the client must supply (photos, prices, credentials) → "Needs client confirmation".

**Exit gate:** each page has one objective and one primary action; every top objection is answered somewhere specific; every section has a reason traceable to research.
