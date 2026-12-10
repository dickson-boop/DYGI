# Revenue-First IA

Status: proposed — 2026-12-10
Companion to `spec/content-register.md`, `spec/asset-manifest.md` and
`spec/hero-video-spec.md`.

## Goal

Keep the mission story, but make the next revenue step obvious on every page.
Revenue means earned income (Drive bookings, events, store) and contributed income
(sponsorships, donations, grants).

## Primary KPIs

| Funnel | Event | Target |
|---|---|---|
| Drive | `drive_quote_started` / `drive_quote_submitted` | Primary |
| Sponsorship | `sponsor_deck_downloaded` / `sponsor_inquiry_submitted` | Primary |
| Donation | `donate_started` / `donate_completed` | Once legal/tax status confirmed |
| Events | `event_ticket_started` / `volunteer_signup_submitted` | Secondary |
| App | `app_store_click` | Secondary |
| Content | Newsletter signup | Nurture |

## Header and navigation

Proposed desktop header:

`Logo · Programs · DYGI Drive · Locations · About · Events · Donate · [Book the Drive]`

- **Book the Drive** is the primary orange button.
- **Donate** is a persistent text or secondary button, not buried in the footer.
- Keep **Contact** in the utility/theme area or footer.
- On mobile, the sticky bar becomes **Call · Book · Donate** (replacing Chat).

If two buttons feel crowded, use `Book the Drive` as the only orange button and
`Donate` as a bordered button.

## Home page — proposed order

1. **Hero** — “Same game. Brighter futures.” + concrete subline + `Book the Drive`
   and `Sponsor a player`.
2. **Proof strip** — partner logos or verified numbers. No unverified metrics.
3. **Who it’s for** — families / students / partners & donors, each with one action.
4. **DYGI Drive** — real photo, what it is, packages/quote CTA. This is the fastest
   revenue section and should sit high.
5. **Sponsor a player** — the $7,500 unit, pod of 10, official tiers, deck download.
6. **Programs** — academies, bootcamps, online, app. Keep it tight.
7. **Events** — next event/State Fair with ticket or volunteer CTA.
8. **App** — live store badges + QR; “take the first course”.
9. **Impact** — real numbers only; otherwise a partner/quote band.
10. **Let’s talk / final CTA** — Book the Drive, Sponsor, Donate.

The current order is: hero → who → impact → Drive → Hub → watch → team → locations
→ partners → sponsors → contact. It is mission-first and revenue-late. The proposed
order moves Drive and sponsorship above the institutional content.

## Page map

| Route | Job | Primary CTA | Revenue track |
|---|---|---|---|
| `/` | Convince + route | Book the Drive | Earned |
| `/dygi-drive` | Sell the mobile lab | Get a quote / book a date | Earned |
| `/get-involved` | Sponsor a player/pod | Download sponsor deck / inquire | Contributed |
| `/donate` | One-time/recurring gift | Donate | Contributed |
| `/events` | What’s next | Tickets / volunteer | Earned + contributed |
| `/events/state-fair` | State Fair activation | Volunteer / sponsor | Earned + contributed |
| `/app` | Download the app | App Store / Google Play | Engagement |
| `/store` | Merch | Buy / pre-order | Earned |
| `/programs` | Program choice | Register interest | Pipeline |
| `/impact` | Trust and outcomes | Sponsor / donate | Contributed |
| `/contact-dygi` | Route inquiries | Send message | Support |

## Drive page

Current page has “Check availability” pointing at the organisation form, no packages
and no pricing. Proposed:

1. Hero with real Drive photo and `Get a quote`.
2. **Packages** — names, price/deposit, inclusions. Needs owner-approved numbers.
3. **Availability** — staff-gated windows; fallback to inquiry.
4. **For schools & organisations** — quote form with date, venue, headcount, goals.
5. **FAQ** — ages, travel, power/space, deposit, cancellation.
6. **Proof** — real event photos and partner logos.

Do not invent prices. If packages are not ready, ship the quote form and label the
page “Custom quote” rather than a fake booking flow.

## Sponsorship page

Two tracks on one page, clearly separated:

### Sponsor a player / fund a pod

- $7,500 — one player.
- $25,000 — Bronze contributor.
- $40,000 — Silver contributor.
- $55,000 — Platinum sponsor.
- $75,000 — Executive partner (10 players, naming rights, coaching hours,
  scholarships).

Each row links to the same “Request the sponsor deck” form with the tier preselected.

### Sponsor an event

- $500–$10,000 event packages for the next fundraiser/State Fair.
- Logo, booth, passes, social, stage mention.

Add a **Download the sponsor deck** form (name, company, email, tier interest) so the
PDF becomes a lead capture, not a dead link.

## Donation page

Do not change the ask until the legal/tax status is confirmed. Once confirmed:

- One-time and monthly amounts with impact framing.
- “Where the money goes” breakdown.
- 501(c)(3)/fiscal sponsor line only if verified.
- Email receipt and privacy link.

## Events and State Fair

- Upcoming events list with date, location, ticket/volunteer CTA.
- State Fair page with shifts, what volunteers do, signup form, sponsor CTA.
- If the 2026 event is past, publish a recap and use the page as a 2027 template.
- Volunteer form fields: name, phone, email, day, shift, shirt style/size,
  group/organisation, notes, consent.

## App page

Replace “coming soon” with:

- App Store and Google Play badges.
- QR code for desktop visitors.
- Three feature blocks: achievements/portfolio, courses, mentors.
- “Free · iOS and Android”.
- App Store/Play links tracked as `app_store_click`.

## Measurement

- Server-side lead records keep `source`, `tier_interest`, `event`, `consent_version`.
- Client events: CTA clicks, form starts, form submits, deck downloads, store clicks.
- Weekly report: Drive quotes, sponsor inquiries, donations, event signups, app clicks.

## Open decisions

1. Legal/entity/tax status.
2. Sponsor pricing and track structure.
3. Drive package prices and deposit.
4. State Fair year.
5. Donation processor.
6. Store fulfilment.
