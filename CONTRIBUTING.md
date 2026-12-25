# Contributing

KiteKit is one self-contained `index.html` plus docs. Contributions that keep it that way are welcome.

## Ground rules

- No backend, no build step, no frameworks. Vanilla HTML/CSS/JS in the single file.
- Warm editorial palette only (ivory paper, espresso ink, bronze/amber/terracotta). No flat violet/green/blue themes.
- Inline SVG icons; zero pictographic emoji.
- Plain-language helpers on every screen — a child and a parent should both understand it.
- Safety content must never recommend glass-coated manjha or flying near power lines/roads.

## Before you send a change

1. If you touch a formula, update FORMULAS.md, README.md and the hand-checked example together.
2. Run `node qa-test.js` — all assertions must pass with zero uncaught errors.
3. Extract the inline script and `node --check` it.
4. Test at a phone width; the layout must stack cleanly.

## Reporting bugs

Include the inputs (height, wind, material, quantity, spool), what the app showed, and what you expected from the formulas in FORMULAS.md.
