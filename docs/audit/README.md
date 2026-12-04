# Preview audit — screenshots (4 Dec 2026)

Captured from the production build (`npm run build && npm start`) using headless
Chrome at the two required widths. These are the 390/1440 evidence for the
build-kit's "Done for Friday" checklist.

**Method:** `chrome --headless=new --window-size=<w>,<h> --virtual-time-budget=4000 --screenshot=...`

| File | Page | Viewport |
|---|---|---|
| `home-1440.png` · `home-390.png` | `/` (hero reel, audience paths, assistant widget) | desktop · phone |
| `drive-1440.png` · `drive-390.png` | `/dygi-drive` (photos, availability, org section) | desktop · phone |
| `hub-1440.png` | `/dygi-hub` (tour facade, room gallery) | desktop |
| `team-1440.png` | `/dygi-team` (headshots in cut cards) | desktop |
| `sponsors-1440.png` | `/get-involved` (tiers, benefits, current sponsors) | desktop |
| `locations-1440.png` | `/locations` (build-kit addresses + map panel) | desktop |
| `programs-1440.png` | `/programs` (hub) | desktop |
| `contact-1440.png` · `contact-390.png` | `/contact-dygi/business` (split form) | desktop · phone |

## Observed in this pass

- Self-hosted Anton / Tektur / Inter render correctly; no fallback flash in the captures.
- Dark theme is the default; orange cut CTAs and `01/02/03` Tektur labels match the comp.
- Team headshots and Drive truck/interior photos load from `/public` as mapped in `docs/build-kit/ASSETS.md`.
- The assistant widget appears on desktop; the phone shots show the sticky action bar (below the fold in the 1200px capture).

## Not captured

- **Lighthouse scores.** `npm i -D lighthouse` failed in this environment:
  the registry has no matching `puppeteer-core@^26.0.0`. Run `npx lighthouse <url>
  --chrome-flags="--headless"` on a machine with a complete registry (or add
  `lighthouse@10`) for the performance/accessibility/SEO numbers.

## Regenerating

```powershell
npm run build
$env:PORT=3113; npm start
# then, per row above:
chrome --headless=new --window-size=1440,1400 --virtual-time-budget=4000 `
  --screenshot=docs\audit\screenshots\home-1440.png http://localhost:3113/
```
