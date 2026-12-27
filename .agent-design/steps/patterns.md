# Composition patterns (structure only — style comes from your tokens and World)

Pick by the shape of the content. Never use the same pattern twice in a row.

| Content | Pattern | Mobile |
| --- | --- | --- |
| One claim | **Poster**: very large type, one supporting line, lots of empty space, evidence bleeding off one edge | Type first, evidence below |
| Claim + evidence | **Annotated object**: a large drawing or image with labelled callouts joined by leader lines | Object, then numbered notes |
| Steps in order | **Rail**: numbered column or timeline where each step has a visible output | Single column, rail on the left |
| Choosing between options | **Matrix**: real `<table>`, options as columns, differences as rows | One option per block, or scroll container with sticky first column |
| Many peers, unequal | **Index**: full-width rows like a catalogue (name · facts · year), detail on demand | Rows stack to two lines |
| Many peers, visual | **Contact sheet**: uneven grid with captions; sizes follow importance | Two columns |
| Story or philosophy | **Column with margin notes**: 60ch text, small facts in the margin | Notes inline |
| Numbers that matter | **Readout**: a few large tabular figures, each with unit, period and source | 2-up |
| Trust | **Ledger**: plain list of verifiable items (cover, materials, credentials) with where to check | Stacked |
| Ask | **Desk**: short form beside what happens next, in order | Next steps after the form |
| Operations screen | **Exceptions first**: what needs action at top, then filters, then dense table; side rail for detail | Summary, then list rows |

Page-level: break the rhythm. Alternate dense and open, wide and narrow, left-weighted and right-weighted,
and change the ground colour at most twice. Align to one column grid. Put the focal point off-centre more often than not.

CSS that keeps layouts from breaking:
`grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr))` · `minmax(0, 1fr)` for fluid columns ·
`flex-wrap: wrap` · wrap wide tables in `overflow-x: auto` · `clamp()` for large type.
