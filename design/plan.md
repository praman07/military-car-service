## Primary action
Book a service bay

## Sections
| # | Section | Question it answers | What is in it (real content) | Shape |
|---|---------|---------------------|------------------------------|-------|
| 1 | Hero | Who is this and what do they do? | Headline, plain scope line, "Book a service bay" + "See services", wide hero photograph | statement |
| 2 | Sample inspection sheet | How do I know they won't overcharge or invent faults? | Illustrative example report (`[confirm]` clearly noted): Brake pads, Battery, Fluids, Action priority | table |
| 3 | Services | Do they handle what my car needs? | Interactive category tabs (`Maintenance`, `Brakes`, `Diagnostics`, `Fleet`) with photo, typical duration, and placeholder estimate `[confirm]` | list of peers |
| 4 | How a visit works | What happens after I drop the keys? | 3 steps: Drop off & log → Written quote & approval → Work & stamped return | sequence |
| 5 | Workshop & paperwork | Is this a real, organized shop for military/private drivers? | Workshop photograph alongside hours, Kaiserslautern location `[confirm]`, English communication, and VAT-form notes `[confirm]` | story |
| 6 | Booking prompt | What is my next step? | Direct concise prompt to reserve a bay or ask a question | form |

## Copy
- Headline: "Clear diagnostics and honest repairs for military and private drivers in Germany."
- Sub-line: "Maintenance, brakes, and ECU fault checks in plain English. You approve every line of the estimate before work starts."
- Primary button: "Book a service bay"
- Secondary button: "See services"
- Section headings: "Sample inspection report", "What we service", "How a visit works", "Inside the workshop", "Ready to schedule"

## States
- Service tabs (Home & `/services`): idle, hover, selected (gliding indicator), keyboard focus-visible.
- Navigation (Desktop top bar & Mobile bottom dock): active route highlight, hover, focus-visible.
- Booking flow (`/booking`): 4-step progression (idle, selected, inline validation hint, confirmation success, restart).
- Contact form (`/contact`): idle, input focus-visible, HTML required validation, sent success, reset.
