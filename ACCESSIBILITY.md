# Accessibility

KiteKit aims to be usable by children, parents and grandparents alike.

- **Plain language first.** Every control and result card explains itself in everyday words; formulas are available but never required.
- **Labels everywhere.** Sliders, selects and number inputs have visible labels plus helper text linked with `aria-describedby`. Colour swatches are buttons with `aria-label` and `aria-pressed`. Checkboxes carry labels; the kite preview SVG has a text alternative; decorative images are hidden from assistive tech or given alt text.
- **Keyboard friendly.** All controls are native inputs/buttons, reachable by Tab, with a visible amber focus ring. The intro can be skipped with Enter/Space as well as tap.
- **Motion respect.** The intro is tap-to-skip and quick (0.9 s) on return visits; `prefers-reduced-motion` collapses animations.
- **Colour is never the only signal.** The wind verdict is words first ("Sweet spot — fly it") with a colour pill as reinforcement.
- **Readable palette.** Espresso ink on ivory paper, large serif numerals for results, minimum touch targets on chips and swatches.
- **Responsive.** Single-column stacking on phones; tables scroll horizontally instead of crushing.

Known limits: the kite preview's sway animation has no pause button (reduced-motion settings cover it), and the snap-scroll kite rail relies on native scrolling.
