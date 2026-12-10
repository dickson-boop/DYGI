# Hero Video Specification

Status: implemented — 2026-12-10 (see “Implemented” below)
Scope: home page hero only.

## Current state

`app/page.tsx` renders a full-bleed autoplay loop:

- `/video/hero-loop.webm` — 2.27 MB
- `/video/hero-loop.mp4` — 1.73 MB
- `/video/hero-poster.jpg` — ~80 KB
- Dark left-to-right gradient over the video.
- Headline: “Same game. Brighter futures.”
- CTAs: “Book the DYGI Drive” and “Find a program”.

Problems:

1. The video is mostly a vehicle; it does not show young people or the learning
   experience.
2. Text sits directly on moving footage behind a gradient, so it competes.
3. The loop is heavy for mobile and has no pause or reduced-motion path.
4. There is no story arc and no clear link between the footage and the CTA.

## Recommended concept — “The lab comes to you”

Keep the cinematic full-bleed feel, but put a **solid angled panel** behind the copy.
The video stays visible on the right, the text is unambiguous on the left.

```
┌────────────────────────────────────────────────────┐
│ LOGO        NAV                         BOOK/DONATE │
│                                                     │
│  ╱───────────────────╲                              │
│ │ SAME GAME.          │   real footage:             │
│ │ BRIGHTER FUTURES.   │   youth → mentor → truck    │
│ │                     │                              │
│ │ We turn gaming into │                              │
│ │ real skills...      │                              │
│ │                     │                              │
│ │ [Book the Drive]    │                              │
│ │ [Sponsor a player]  │                              │
│  ╲───────────────────╱                              │
└────────────────────────────────────────────────────┘
```

Why this option:

- It preserves the current immersive hero.
- The copy no longer depends on the video being dark in the right place.
- The video can be brighter and more human.
- The angled edge matches the cut-corner design language.

On mobile, use the **poster only** with a play button. No autoplay.

## Storyboard — 8–12 second loop

| Time | Shot | Purpose |
|---|---|---|
| 0–3s | Young person reacting/laughing while playing; hands on controller | Joy and recognition |
| 3–6s | Mentor leaning in, pointing at a screen; close-up of hands/code/racing rig | Learning and mentorship |
| 6–9s | DYGI truck exterior or interior; students boarding/playing | The mobile lab |
| 9–12s | Wide community shot or logo-safe end frame | Belonging and brand |

Rules:

- No baked-in text. Headline and CTA stay in HTML.
- Keep the subject on the right 55%; the left 45% is the text safe area.
- Grade toward navy/orange; remove teal/coral casts from the old brand.
- Cut on motion, loop seamlessly; avoid a hard logo end card that breaks the loop.
- Real footage only for the final film. Do not generate synthetic youth.

## Layout specification

### Desktop (≥1024px)

- Section height: `min(86vh, 820px)`, minimum 640px.
- Video: `object-cover`, full bleed.
- Copy panel: left, 42–48% width, solid `#0B0B0C` at 96–100% opacity, angled right
  edge (cut-corner language), generous padding.
- Eyebrow: “Minnesota’s mobile gaming + tech lab”.
- H1: “Same game. Brighter futures.” with “Brighter futures.” in orange.
- Subline: “We turn gaming into real skills, certifications and careers — and bring
  the mobile lab to your school or event.”
- Primary CTA: **Book the Drive**. Secondary: **Sponsor a player**.
- Small trust line below: partner names or “Since 2023 · Twin Cities” only if verified.

### Mobile (<768px)

- Poster image only, no autoplay.
- Copy block below or over a dark scrim; no video download.
- Primary CTA full width, secondary below.
- Keep the sticky action bar: Call · Book · Donate.

## Video technical specification

| Item | Target |
|---|---|
| Duration | 8–12 seconds, seamless loop |
| Desktop | 1920×1080, 24–30 fps, H.264 MP4 + VP9/AV1 WebM |
| Mobile | 1280×720 or poster only |
| Desktop weight | ≤ 2.5 MB |
| Mobile weight | ≤ 1.0 MB if video is served at all |
| Poster | AVIF/WebP + JPEG fallback, ≤ 150 KB |
| Audio | None; muted |
| Text | None in video |
| Loading | `preload="none"`, load after idle or on interaction |
| Motion | Pause control; `prefers-reduced-motion` → poster |
| Accessibility | Decorative `aria-hidden`; accessible description near the copy |

Do not use a 9 MB full reel as the hero. Keep the full reel for a “Watch the film”
modal or a separate page.

## Production routes

| Route | What | Effort | When to use |
|---|---|---|---|
| **A. Edit existing footage** | Jerry Gamble clips + truck reel, colour grade, 3-beat cut | Low | First prototype; recommended start |
| **B. Hybrid** | Real footage + motion graphics: hex grid, orange lines, kinetic cuts | Medium | Recommended final |
| **C. New half-day shoot** | Film at a Drive event or academy | High | If budget and consent allow |
| **D. Motion-only brand film** | 3D truck/controller, type, no people | Medium | If real footage is unusable |
| **E. AI video** | Sora / Veo / Runway / Kling / Luma | Low–medium | Animatic or abstract background only |

### On “bringing in another model”

If this means an **AI video model**:

- Use it for **animatics, abstract backgrounds, hex/light textures, camera
  pre-visualisation**.
- Do **not** use it for synthetic young people, testimonials, or the final hero.
  For a youth nonprofit, the trust and consent cost outweighs the speed.
- Disclose AI-generated visuals if any are used.
- Models to evaluate: Sora, Veo, Runway Gen-4, Kling, Luma Ray. They are useful for
  look development, not for replacing real program footage.

If this means an **external editor/agency**: a local editor with existing footage is
the best value. A motion designer is the next step. A full production crew is only
worth it once the revenue pages are live and the message is settled.

If this means **another LLM for copy/QA**: not needed for the video. It can help
pressure-test headline variants, but the bottleneck is footage and edit, not copy.

## Approved source clips

The Jerry Gamble event clips are cleared as source footage:

| Clip | Duration | Source | Issue |
|---|---:|---|---|
| `937A5041.MP4` | 5s | 1080p, ~94 Mbps, 58 MB | Far too heavy for web |
| `937A5042.MP4` | 6s | 1080p, ~84 Mbps, 72 MB | Far too heavy for web |

They are the right *duration* but need a web encode. Target: 1280×720, 24–30 fps,
no audio, 1.0–1.8 MB. Example for an editor:

```bash
ffmpeg -i 937A5042.MP4 -t 6 \
  -vf "scale=1280:-2,fps=30" \
  -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p \
  -an -movflags +faststart hero-gamble-720.mp4
```

The current environment now has a local FFmpeg build under `tools/ffmpeg` (not
committed). The encoded cut and poster are in `public/video/`.

## Implemented — 2026-12-11 (current)

The first encode used `937A5041.MP4`, a 5-second two-shot of two students. It was
emotional but **too static at hero size** — it read as a photograph rather than a
moving image. The unused 91-second `hero-reel-full.mp4` has the truck exterior,
the PC interior, racing and event footage, so the hero now uses a six-second cut
from that reel.

- Source: `public/video/hero-reel-full.mp4`, 2s–8s.
- Montage: truck exterior → PC interior → racing/gaming.
- Encode: 1280×720, H.264 MP4, CRF 24, no audio, 24 fps, faststart.
- Outputs:
  - `public/video/hero-reel-cut.mp4` — 942 KB
  - `public/video/hero-reel-cut.webm` — 813 KB
  - `public/video/hero-reel-cut-poster.jpg` — 144 KB (1600×900)
- `HeroMedia` confines the desktop video to the visible right panel; mobile gets
  the poster only. A CSS poster fallback sits behind the media so a failed video
  never renders as a black panel.

Command used:

```bash
ffmpeg -ss 2 -i public/video/hero-reel-full.mp4 -t 6 -an \
  -vf "scale=1280:720:flags=lanczos" \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -movflags +faststart public/video/hero-reel-cut.mp4
```

The earlier `937A5041` cut remains in `public/video/` as a fallback asset.

## Acceptance criteria

- Headline is readable at 1440 and 390 without relying on the video being dark.
- The first frame/poster clearly shows a young person, not just a truck.
- Mobile does not download the hero video.
- LCP is the poster/headline, not the video.
- No layout shift when the video loads.
- Pause control is keyboard reachable; reduced motion shows the poster.
- The primary CTA is visible without scrolling at 1440×900 and 390×844.
- The loop has no visible jump.

## Open decisions

1. Route: **A** (angled panel), **B** (split), or **C** (poster-first)?
   Recommendation: A on desktop, C on mobile.
2. Use existing footage or commission a half-day shoot?
3. Is consent cleared for the Jerry Gamble clips?
4. Do we keep the current 2.27 MB loop as an interim, or replace it before launch?
5. Who edits/approves the final cut?
