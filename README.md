# KiteKit

**Build it. Balance it. Watch it climb.**

KiteKit is a free, single-file web app that sizes a classic diamond kite (patang) before you cut any paper. Tell it the kite height, today's wind, sail material, colour, batch quantity and spool length — it works out width, sail area, spar lengths, bow depth, bridle points, tail length, sheets and bamboo to buy, estimated pull, safe line rating, a plain-words wind verdict, and the full cost.

Built for Sankranti season, school kite days, and anyone who has ever glued a kite together and watched it spin straight into the ground.

## Live app

https://abhiramunni.github.io/kitekit/

## Features

- **Live planner** — height (40–120 cm), wind (5–40 km/h), material (tissue / plastic / ripstop), 4 sail colours, quantity (1–50), spool metres. A diamond-kite SVG preview rescales and recolours as you type, next to an altitude ruler.
- **Flight-log cards** — width, sail area, spars + bow depth, bridle points, tail + bow count, sheets, bamboo metres, pull + line rating, cost total and per kite, string per kite with a tangles warning.
- **4 presets** — Classic Patang, Kids First Kite, Festival Giant, Beach Delta Day.
- **Wind verdict** — plain words with a colour pill: too light / sweet spot / strong / too strong.
- **Kite types rail** — Patang, Delta, Sled, Box, Parafoil, Fighter with wind ranges and difficulty.
- **Beaufort wind table** — read the wind from leaves and flags, no instruments.
- **8 build steps + 8 safety checks** — ticked progress saved on your device.
- **6-question sky quiz** — explanations for every answer, best score saved.
- **Saved designs shelf** — save, reload and delete designs; two samples included.
- **Copy shopping list** — one tap, with a text fallback.
- Cinematic intro (tap to skip, quick on return visits), 3-step tour, warm editorial palette, Ken Burns photography, fully responsive, accessible labels.

## Formulas (summary — full detail in FORMULAS.md)

| Quantity | Formula |
|---|---|
| Width W | round1(0.82 × H) |
| Sail area | (H × W / 2) / 10000 m² |
| Bow depth | round1(0.08 × W) |
| Bridle points | round1(0.22 × H) and round1(0.55 × H) from the nose |
| Tail | 6 × H cm, bows = floor(tail / 25) |
| Sheets per kite | ceil((H × W / 2) / (70 × 50 × 0.8)) |
| Bamboo | ((H + W) / 100) × qty metres |
| Estimated pull | area × (wind / 10)² × 0.9 kg |
| Line rating | ceil(pull × 3 × 2) / 2 kg (up to nearest 0.5) |
| Total cost | sheets×price + bamboo×₹25 + ₹60 spool + ₹30 glue/tape |

Sheet prices: tissue ₹12, plastic ₹18, ripstop ₹140.

### Hand-checked default example

H = 60 cm, wind 15 km/h, tissue, qty 5, spool 100 m:

- Width = 0.82 × 60 = **49.2 cm**; area = (60 × 49.2 / 2) / 10000 = **0.1476 m²** (shows 0.15)
- Bow = 0.08 × 49.2 = **3.9 cm**; bridle **13.2 cm** / **33.0 cm** from nose
- Tail = **360 cm**, bows = floor(360/25) = **14**
- Sheets per kite = ceil(1476 / 2800) = **1**; total **5**
- Bamboo = (109.2/100) × 5 = **5.46 m**
- Pull = 0.1476 × 2.25 × 0.9 = **0.30 kg**; line rating **1.0 kg**
- Cost = 5×12 + 5.46×25 + 60 + 30 = 286.5 → **₹287**; per kite **₹57**
- Wind 15 km/h → **"Sweet spot — fly it"**; string per kite 20 m → short-lines warning

## How to run

Open `index.html` in any modern browser. No build step, no backend, no signup. Data lives only in `localStorage` under the key `kitekit_v1`.

## Safety note

Estimates are planning guides, not guarantees. Fly only in open ground away from power lines, roads and crowds. Use plain cotton string — never glass-coated manjha. Never fly in rain or lightning. Follow local rules on kite flying and string types. See SAFETY.md.

## Tech

One self-contained `index.html` (Fraunces + Inter via Google Fonts), two AI-generated WebP photographs with graceful fallbacks, inline SVG icons, zero emoji. QA: `node qa-test.js` (jsdom, 83 assertions).

MIT licensed. Made by Abhiram Unni.
