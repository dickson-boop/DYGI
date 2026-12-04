# DYGI site: build brief (v1, Dec 2 2026)

Goal: a working preview of the new dygi.org by **Friday Dec 4**, built with what we have now. Gaps are visible placeholders, never invented content.

Visual reference: `design/Main.dc.html` (desktop) and `design/Phone.dc.html` (phone). Match their layout, type, colour and motion. They are mockups in a custom HTML format; rebuild them as Next.js components, do not copy the format.

## Stack
Next.js App Router + TypeScript + Tailwind, Vercel, repo `accelixir/dygi`.
- Content: read DYGI's existing Sanity project `pz57gj4b`, dataset `production`, through its public read API (no login needed for public reads): posts (17), events, team. If the server can't reach `api.sanity.io` or `cdn.sanity.io`, report it (allowlist is a Chair tap) and use local JSON copies for the preview.
- Forms and leads: **Supabase (DYGI project) is the system of record** for the preview. Tables: `leads` (type: family | organisation | sponsor | donor | drive_inquiry | newsletter), with consent version and timestamp. Each submission: row in Supabase → row in the "DYGI Calls & Leads" Sheet → email alert (mock/local capture until outbound is tapped). Write a `crm` adapter interface so HubSpot sync plugs in later without touching forms.
- No Stripe, store or self-serve booking in this preview (phase 2). The Drive page uses the inquiry form.

## Design rules (non-negotiable)
- Colours from DYGI's official brand guide (`assets-inbox/brand/brand-guide-colors-and-fonts.png`): Orange `#FB8500`, Navy `#023047` (the logo SVGs mix `#023047`/`#033047`; use `#023047`), site base `#0B0B0C`, off-white `#F4F1EA`. Accents, sparingly: Sky `#219EBC`, Teal `#3CBDB4`, Gold `#FFB703`, Coral `#F96656`. The guide's pastel row is for print/kids' materials, not the site UI. Black text on orange buttons (never white).
- Type: Anton (headlines, caps; the guide's official font), Tektur (labels, buttons, numbers), Inter (body).
- Angled "controller" cut corners on buttons, cards and image frames (`clip-path` as in the mockup). Orange wave divider. Drifting hexagon outlines in the Hub section.
- Motion: scroll reveals, sponsor marquee, wave, team hover swap. All off under `prefers-reduced-motion`.
- Banned: gradient blobs, three identical icon cards as main content, stock illustration, pastels, rounded-everything, emoji icons, lorem ipsum.

## Home, top to bottom (see mockup)
1. Sticky header: horizontal logo, nav (Programs, DYGI Drive, Locations, About, Events, Donate), orange **Contact us**.
2. Hero: full-screen intro video = David Le's Wix reel (`hero-reel`), autoplay muted loop playsinline, poster still; headline "SAME GAME. BRIGHTER FUTURES."; buttons Book the DYGI Drive / Find a program.
3. Who it's for: 01 Families / 02 Students / 03 Partners & donors.
4. Impact: 3 numbers + youth quote. Numbers render ONLY when verified (show nothing, not "0+"); preview shows the bracket placeholders.
5. DYGI Drive (orange band): truck + interior photos, Check available dates / Bring it to your school (both go to the Drive inquiry for now).
6. Wave divider, then DYGI Hub: YWCA + Velocity, RSVP, YouTube "YWCA Tour Walkthrough" (`7CHo5BF6988`) as a click-to-load facade (youtube-nocookie on click, thumbnail first).
7. Watch DYGI: horizontal row of the channel videos (IDs in ASSETS.md), same facade.
8. Meet the team: full-body photo, hover/focus/tap cross-fades to headshot; name + role overlay.
9. Locations: cards + map (Mapbox or a static map for the preview); pin and card highlight each other.
10. Partner sites logos; Sponsors band: logo marquee + tiers (Power-Up $2,500, Skill Builder $5,000, Innovation $7,500, Title $10,000) + Become a sponsor.
11. Let's talk: family vs organisation forms, tap-to-call 651-240-6366.
12. Footer with Privacy, Terms, Accessibility, Safeguarding (placeholder pages OK, clearly marked draft).
- Chat assistant widget bottom-right (desktop); phone gets a sticky bottom bar: Call / Chat / Book Drive. Widget may be a placeholder button for the preview.

## Other pages for the preview
/programs (+ academy, online), /dygi-drive, /dygi-hub, /locations, /about-dygi, /dygi-team, /get-involved, /events, /newsletter (+ [slug]), /app, /contact-dygi (+ /business, /enroll), legal pages, real 404. Keep live slugs.

## Done for Friday
Preview URL works at 390 and 1440; every page renders with real assets or a labelled placeholder; forms write to Supabase and the Sheet; Lighthouse mobile ≥ 90; no console errors; screenshots of every page at both widths; PR in `accelixir/dygi`, reviewed by Codex. Production, DNS and real outbound email stay Chair taps.
