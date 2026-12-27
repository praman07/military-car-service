# Step: Build — implement the plan exactly

Single HTML page: put `<style data-ad-tokens></style>` in `<head>` BEFORE your own styles, then run
`node .agent-design/bin/ad.mjs tokens <same options> --into index.html`.
Framework project: import tokens.css into the global stylesheet and follow the project's conventions and docs.

Budget: one page of roughly 400–700 lines. Insert the tokens as soon as `<head>` exists, before writing the body.
A small finished page beats a large unfinished one. Fix problems with small edits; do not rewrite the file.
Never write a long page in one tool call (it gets cut off). First write the skeleton: head, token block, and one empty
`<section id="…">` per planned section. Then fill one section per edit, then styles, then script.

Order: semantic HTML with all the real copy → layout at 390px → wider layouts → states → the signature element → motion.

Must be true
- `lang`, viewport meta, `<title>`, one `<h1>`, `<main>`, skip link.
- Use token variables for every colour, size and space. No other raw colours.
- Buttons are `<button>`, links are `<a href>` that go somewhere real.
- Every field has a `<label>`; submitting shows an error or a success message in text.
- Content is visible without JavaScript. Never start content at `opacity: 0` waiting for a scroll script.
- Images have `alt`, width and height. No remote image URLs you have not verified.
- Write the whole page. No "rest of the content here" comments.

Then: `node .agent-design/bin/ad.mjs next`
