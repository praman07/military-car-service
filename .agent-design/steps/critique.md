# Step: Critique — judge it as someone who did not build it

If you can start a separate agent or fresh session, give it ONLY the brief and screenshots and ask it to do this step.
Otherwise do it yourself and say it was a self-review.

Write `design/critique.md`:

```markdown
## Looked at
Which screenshots you opened, or "none — cannot view images".

## Scores
| Lens | 1-5 | Evidence (what you saw) |
|------|-----|-------------------------|
| Customer: are the worries answered before the ask? | | |
| Creative: would this be recognisable without the logo? | | |
| Craft: type, spacing, alignment, hierarchy | | |
| Mobile: designed for the phone, or just stacked? | | |
| Honesty: nothing invented, placeholders marked | | |

## Weakest point
The single biggest problem.

## Fixed
What you changed because of it, then re-run `ad qa`.

## For the client
Everything marked [confirm].
```

3 = competent and ordinary. 4 = distinctive with minor issues. Do not give 5 without naming what makes it exceptional.
Any score under 3 must be fixed before finishing.
