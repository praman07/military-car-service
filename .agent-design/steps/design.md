# Step: Design system — decide values before writing the page

1. Generate tokens (colour contrast, fluid type and spacing are computed for you):

```bash
node .agent-design/bin/ad.mjs tokens --mode light --hue 80 --chroma 0.01 --accent-hue 45 --accent-chroma 0.14 \
  --ratio 1.25 --radius 2 --display "Your Display Font" --body "Your Body Font" --out tokens.css
```
The numbers above are only syntax. Choose yours from the direction:
hue 0–360 (30 red-orange · 80 sand · 150 green · 220 steel blue · 300 plum) · chroma 0.002 neutral → 0.04 tinted ·
ratio 1.125 dense tool · 1.25 balanced · 1.414+ editorial · radius 0 precise → 16 soft.

Fonts (Google Fonts, open licence). Pick for the World, one display + one body, never the first that comes to mind:
- editorial serif: Fraunces, Newsreader, Instrument Serif, Source Serif 4, Libre Caslon Text
- condensed / industrial: Archivo, Barlow Condensed, Oswald, Saira, Big Shoulders Display
- grotesk: Schibsted Grotesk, Public Sans, Hanken Grotesk, Work Sans, Familjen Grotesk
- humanist: Figtree, Alegreya Sans, Atkinson Hyperlegible, Source Sans 3
- technical data: IBM Plex Sans, IBM Plex Mono, JetBrains Mono

2. Read `.agent-design/steps/patterns.md`, then write `design/design.md` — under 40 lines. Decisions, not code:

```markdown
## Tokens
The exact tokens command you ran.

## Composition
For each section in plan.md: the pattern, what the eye hits first, and how it rearranges at 390px.

## Signature
How the memorable element is built (SVG, CSS grid, canvas…), and what it shows without JavaScript.

## Motion
At most one signature moment plus quiet hover/focus feedback. What happens with reduced motion.

## Imagery
No invented photos. Draw with SVG/CSS in the World's visual language, or leave a labelled slot stating
what photograph the client needs to supply.
```
