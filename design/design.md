## Tokens
`node .agent-design/bin/ad.mjs tokens --mode light --hue 90 --chroma 0.008 --accent-hue 155 --accent-chroma 0.11 --ratio 1.25 --radius 6 --display "Schibsted Grotesk" --body "IBM Plex Sans" --out design/tokens.css`

Verified contrast:
- ink on ground: `15.4:1`
- ink-muted on surface: `4.7:1`
- accent on ground: `4.9:1`
- accent-ink on accent: `5.3:1`

## Composition
1. **Hero (Poster):** Large left-aligned Schibsted Grotesk headline, concise scope copy, primary action (`Book a service bay`), and wide framed workshop/X5 photograph. At `390px`: copy stacks above the 16:9 image.
2. **Sample inspection report (Matrix):** Real `<table>` styled like a crisp German mechanic's job sheet with filter pills (`All`, `Action`, `Monitor`, `OK`) showing illustrative measurements (`mm`, `V`, `%`). At `390px`: wrapped in `overflow-x: auto` with crisp horizontal scroll.
3. **Services (Index):** Full-width catalogue rows (`Maintenance`, `Brakes`, `Diagnostics`, `Fleet & Military`) with expandable inline photo/details on click. At `390px`: rows stack cleanly to two lines with price/time right-aligned.
4. **How a visit works (Rail):** 3-step numbered vertical/horizontal rail (`01 Drop off & log`, `02 Written quote & approval`, `03 Work & stamped return`). At `390px`: single column with left rail rule.
5. **Workshop & paperwork (Column with margin notes):** 60ch workshop narrative + photograph beside structured margin facts (address `[confirm]`, hours `[confirm]`, VAT-form notes `[confirm]`). At `390px`: notes sit cleanly below prose.
6. **Booking desk (Desk):** Direct concise prompt beside what happens next in order. At `390px`: stacked.

## Signature
An interactive **Sample Inspection Sheet** (`<table>`) using native HTML, CSS, and React state. Clicking status filters smoothly narrows the checklist and highlights measured values (`tabular-nums`). Works as a readable full table even without JavaScript.

## Motion
- One orchestrated hero entrance (`12px` rise, `0.38s` ease-out).
- Smooth `layoutId` gliding active pill on the inspection filter and navigation.
- Quiet CSS hover/focus transitions (`160–220ms`) and compositor-only progressive bottom scroll blur.
- `<MotionConfig reducedMotion="user">` disables non-essential motion when requested.

## Imagery
Uses existing photographs in `web/public/images/`:
- `hero-x5.jpg` (Hero showcase)
- `service-oil.jpg` (Maintenance detail)
- `service-brake.jpg` (Brake service detail)
- `workshop.jpg` (Workshop section)
