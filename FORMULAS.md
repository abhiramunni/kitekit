# KiteKit formulas

Every number in the app comes from these formulas. H = kite height in cm (nose to tail), W = width, qty = number of kites, wind in km/h. `round1` rounds to one decimal.

## Geometry (diamond / patang)

- **Width** W = round1(0.82 × H). A diamond slightly narrower than tall is the stable classic proportion.
- **Sail area** = (H × W / 2) / 10000 m². A diamond's area is half the product of its diagonals; dividing by 10000 converts cm² to m². Displayed to 2 decimals; the exact value feeds the pull formula.
- **Spine spar** = H cm. **Cross spar** = W cm.
- **Bow depth** = round1(0.08 × W) cm — how far the cross spar bends back at its centre, held by a string between the tips.
- **Bridle points** = round1(0.22 × H) and round1(0.55 × H) cm from the nose, along the spine.
- **Tail length** = 6 × H cm. **Tail bows** = floor(tail / 25), one paper bow every 25 cm.

## Materials

- **Sheets per kite** = ceil((H × W / 2) / (70 × 50 × 0.8)). Sheets are 70×50 cm; the 0.8 factor allows 20% cutting waste. Total sheets = sheets per kite × qty.
- **Bamboo** = ((H + W) / 100) × qty metres (spine + cross spar per kite).
- **Sheet prices**: tissue ₹12, plastic ₹18, ripstop nylon ₹140. Bamboo ₹25/m. String spool ₹60 flat. Glue + tape ₹30 flat.
- **Total cost** = total sheets × sheet price + bamboo × 25 + 60 + 30, rounded to the nearest rupee. **Per kite** = round(total / qty).

## Wind and pull

- **Estimated pull** = areaExact × (wind / 10)² × 0.9 kg. Pull grows with the square of wind speed — doubling the wind roughly quadruples the pull.
- **Recommended line rating** = ceil(pull × 3 × 2) / 2 kg: three times the estimated pull, rounded up to the nearest 0.5 kg.
- **Wind verdict**: under 8 km/h "Too light — wait for a breeze"; 8–25 "Sweet spot — fly it"; 26–32 "Strong — fly a smaller kite"; over 32 "Too strong — keep it grounded".
- **String per kite** = floor(spool metres / qty). Under 30 m per kite triggers the short-lines warning.

## Worked default (H 60, wind 15, tissue, qty 5, spool 100)

W = 49.2 cm · area = 0.1476 m² (0.15 shown) · bow 3.9 cm · bridle 13.2 / 33.0 cm · tail 360 cm · 14 bows · 1 sheet/kite, 5 total · bamboo 5.46 m · pull 0.1476 × 2.25 × 0.9 = 0.30 kg · line 1.0 kg · cost 60 + 136.5 + 90 = ₹287 · per kite ₹57 · string 20 m/kite (short warning).

These exact values are asserted in qa-test.js.
