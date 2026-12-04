# Preview audit — screenshots (4 Dec 2026)

Captured from the production build (`npm run build && npm start`) using headless
Chrome at the two required widths. These are the 390/1440 evidence for the
build-kit's "Done for Friday" checklist.

**Method:** headless Chrome (`--headless=new --virtual-time-budget=6000`), rendered at
**2× device pixel ratio** (`--force-device-scale-factor=2`) so every shot is retina-sharp:
desktop frames are `2880×4400` (1440×2200 CSS), phone frames are `780×3200` (390×1600 CSS).
PNGs are palette-compressed with `sharp` (18.8 MB → 7.5 MB, no visible banding at 1× zoom).

**Phone-capture caveat:** Chrome on Windows clamps its window to a ~492 px minimum, so
`--window-size=390,…` silently renders a 492 px layout and crops it — which is what the
first pass of these phone shots did. The current 390 shots load the site in a
`390×1700` iframe and the capture is cropped to `780×3200`, so the viewport is a true 390.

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
- Team headshots, Drive photos and Hub rooms now go through `next/image`. The optimizer was
  probed directly — `/_next/image?url=%2Fdrive%2Fdrive-01.jpg&w=640` returns
  `image/avif` (31 KB) to AVIF-capable browsers, `image/webp` (40 KB) to WebP-only ones and a
  54 KB resized JPEG otherwise, rather than the 446 KB 2400 px source.
- The phone shots now show the real 390 layout: hamburger menu, stacked CTAs, 3-up stat row.
- Sponsorship tier names and donation amounts use the theme-aware `text-link` token
  (orange on dark, `#A85400` on light) — the earlier `text-navy` was near-invisible on dark.

## Not captured

- **Lighthouse scores.** `npm i -D lighthouse` failed in this environment:
  the registry has no matching `puppeteer-core@^26.0.0`. Run `npx lighthouse <url>
  --chrome-flags="--headless"` on a machine with a complete registry (or add
  `lighthouse@10`) for the performance/accessibility/SEO numbers.

## Regenerating

```powershell
npm run build
$env:PORT=3113; npm start

# desktop (1440 CSS px, output 2880×4400)
chrome --headless=new --hide-scrollbars --force-device-scale-factor=2 `
  --window-size=1440,2200 --virtual-time-budget=6000 `
  --screenshot=docs\audit\screenshots\home-1440.png http://localhost:3113/

# phone (true 390 CSS px, output 780×3200 cropped from the left)
# wrapper.html: <iframe src="http://localhost:3113/" style="width:390px;height:1700px;border:0"></iframe>
chrome --headless=new --hide-scrollbars --force-device-scale-factor=2 `
  --window-size=520,1800 --virtual-time-budget=6000 `
  --screenshot=%TEMP%\home.png file:///C:/path/to/wrapper.html
node -e "require('sharp')('%TEMP%/home.png').extract({left:0,top:0,width:780,height:3200}).png().toFile('docs/audit/screenshots/home-390.png')"
```
