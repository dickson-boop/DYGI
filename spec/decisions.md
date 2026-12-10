# Decision Ledger — DYGI Rebuild v2

Every decision below was confirmed with DYGI on Dec 2, 2026. Each carries the
evidence that drove it, so the reasoning survives staff turnover.

---

## D-01 — Commerce: Stripe Checkout + a real `/store` catalogue page

Product grid rendered from the CMS `Product` type; each item opens a **Stripe
Checkout session**. **No cart and no inventory management in v1.**
Receipts come from Stripe; tax via Stripe Tax; order notification via webhook.

*Evidence:* no storefront exists today (`/store` 404). The only payment rail in
production is HubSpot Payments (3 links), which has no catalogue or cart.

*Consequence:* `Product.variants` and `Product.inventory` are v2 fields. Mixed
carts and bundle discounts are out of scope in v1.

---

## D-02 — Booking: custom, in-house, on the new site

The Drive booking is built inside the rebuild. It replaces the current HubSpot
Meetings flow for Drive bookings. `dygidrive.com` is **not** part of the picture:
it does not resolve (NXDOMAIN), so there is no dependency and no redirect.

*Evidence:* `dygidrive.com` returns "DNS name does not exist" (Dec 2, 2026). The
live booking mechanism is `meetings-na2.hubspot.com/steven-seley`, and
`/dygi-drive` is a 404 wrong-turn page — the vendor never shipped a Drive page.

*Consequence:* Steven's HubSpot Meetings link is retained only for **organisation
sales calls**, not Drive bookings.

---

## D-03 — Deposits vary per package × location

The booking flow is package-aware with per-package pricing and a per-location
price override.

*Evidence:* stated by DYGI; consistent with three distinct HubSpot payment links
found in the production bundle (likely three tiers). Those tiers seed the
`BookingPackage` documents.

---

## D-04 — Deposit collected at booking, via Stripe Checkout

The slot is not confirmed until payment succeeds; a Stripe webhook marks the
booking `confirmed`. Refunds are manual from the Stripe dashboard in v1.

*Consequence:* requires an atomic capacity check and a **15-minute expiry** on
unpaid holds, or two families can pay for the same window. This is specified in
`design.md` and `requirements.md` (FR-17).

---

## D-05 — Build: replace the vendor frontend; reuse Sanity and HubSpot

A vendor/agency built the current Vercel app. DYGI has access. The rebuild
**replaces the frontend** and **reuses** the Sanity project (`pz57gj4b`, studio at
`dygi-studio.sanity.studio`) and the HubSpot portal.

*Evidence:* bundle contains `cdn.sanity.io`, `api.sanity.io`,
`dygi-studio.sanity.studio`, `meetings-na2.hubspot.com`, three
`payments-na2.hubspot.com` links, EmailJS, Cloudinary (`dynw7lxhc`), Mapbox, and
GA4 `gtag`.

*Consequence:* the 17 existing newsletter posts, 3 events, and all images stay
where they are — there is no content migration project. Only schema alignment.

---

## D-06 — Booking tracks: BOTH, on one `/dygi-drive` page

| Track | Flow |
|---|---|
| **Families (self-serve)** | location → date → slot → package → guardian/youth details + consent → **Stripe deposit** → confirmed |
| **Organisations (quote-first)** | "Bring the Drive to your school or organization" → inquiry form → **HubSpot Deal** → Steven quotes → invoice deposit → confirmed |

The self-serve engine is **staff-gated**: staff open availability windows in
Sanity Studio. Until they do, the section shows "No dates currently open — send
an inquiry." The inquiry form is the **permanent fallback**, so the page can never
dead-end.

*Sub-defaults (overridable):* capacity = 1 party per window · windows are
free-form (staff set start/end per location/date) · deposit = flat per package,
balance due at the event and collected by staff · refund default "deposit
refundable until 7 days before" (needs sign-off for `/terms`) · service area = the
`/locations` list + "custom venue?" → inquiry · staff admin = Sanity Studio list
(no calendar UI in v1) · bookings sync to a HubSpot "Drive Bookings" pipeline,
non-blocking · the three HubSpot payment-link tiers become the seed packages.

*Evidence:* every Drive mention in the newsletter is an organisation/community
event (State Fair, YMCA, Sanneh Foundation, PWCC, 100 Black Men), and the current
tool is a sales meeting — but DYGI wants the self-serve party business too.
Gating the calendar makes the engine dormant rather than wasted if family demand
never materialises.

## D-07 — Metrics: CMS toggle, verified-only

The metrics section renders **only** when the section toggle is on **and** at
least one metric is `verified`. Otherwise the section is absent. The site must
never display `0+` again.

*Evidence:* `/about-dygi` currently renders `0+ Tech certifications`,
`0+ Site partnerships`, and `0+ Youth in DYGI programs`, because the Sanity
`Metric` values are unset. DYGI states the numbers are sensitive/undecided.

---

## Stack (locked)

| Layer | Choice | Note |
|---|---|---|
| Frontend | **Next.js App Router**, TypeScript, Tailwind | Needs route handlers for Stripe webhooks and forms |
| Rendering | SSG for marketing pages; SSR/route handlers for forms, commerce, booking | FR-01 |
| CMS | **Sanity, existing project `pz57gj4b`** | Studio: `dygi-studio.sanity.studio` |
| Commerce | **Stripe Checkout** + Stripe Tax | Single payment rail |
| Booking | In-house; availability in Sanity; Stripe deposits | D-02…D-04, D-06 |
| CRM | **HubSpot, existing portal** | Pipelines: business, youth enrollment, drive bookings |
| Email | **Resend** | Replaces EmailJS; EmailJS retired at cutover |
| Images | Sanity CDN + existing Cloudinary (`dynw7lxhc`) | |
| Maps | Mapbox (existing) | Locations page |
| Analytics | GA4 (existing) + **Plausible on youth-facing flows** | Consent banner required |
| Hosting | **Vercel**; preserve apex 307 → `www.dygi.org` | Vendor deployment kept as rollback |
| Video | Mux or Cloudflare Stream with captions | Only once an asset exists |

---

## Accepted package defaults

| # | Item | Call |
|---|---|---|
| 1 | Metrics | **OVERRIDDEN** — CMS toggle, verified-only (D-07) |
| 2 | Brand name | Public: "Disinvested Youth Gaming Initiative" until the 501(c)(3) letter says otherwise; legal name in footer; App Store "Developed" reconciled in copy, not renamed |
| 3 | App page | `/app` with captioned video + both store links; Play link only after console verification; no video = placeholder section, never a broken embed |
| 4 | Donations | Stripe single-rail `/donate`, one-time in v1 |
| 5 | Assets | Reuse Cloudinary/Sanity; re-confirm headshot permissions; app video is the gap |
| 6 | Owners | Booking: Steven Seley · Content: Hal Reynolds · Store ops: **TBD** · Analytics: **TBD** |
| 7 | Repo/hosting | New repo in DYGI's GitHub org (**TBD**) · Vercel under DYGI · keep apex→www · vendor app kept for rollback |
| 8 | Analytics | GA4 + consent banner; Plausible on youth flows; FR-10 conversion events |
| 9 | Go-live | Staging + smoke checklist; Vercel alias swap; sitemap submission via existing Search Console verification |
| 10 | IA & redirects | **Keep live slugs** (`/about-dygi`, `/dygi-team`, `/get-involved`, `/locations`, `/contact-dygi`, `/newsletter`, `/events`); create missing routes; redirect legacy WordPress-era URLs |
| 11 | Events | Status derived from dates; fix the malformed Dec 23 entry; past events leave "Upcoming" |

---

## Withdrawn / rejected options

| Option | Why rejected |
|---|---|
| WooCommerce / keep WordPress | Contradicts the rebuild; no WordPress remains on the domain |
| Shopify Buy Button | Inventory and pickup are not needed for ≤15 low-stock SKUs; adds a second vendor |
| Keep HubSpot Meetings as the Drive booking engine | Cannot do package × location × slot with in-flow deposits; current UX is a 404 |
| Migrate booking to Cal.com/Calendly | Superseded by D-02 (in-house) |
| "v1 = mailboxes, CRM in v2" | Obsolete: HubSpot is already in production |
| Contentful | Sanity already exists and holds the content |
| Renaming live slugs to the v1 IA (`/about`, `/team`, `/sponsors`, `/contact`) | Costs SEO continuity for no functional gain |
| HubSpot Payments for the store | No real catalogue/cart; Stripe needed anyway for deposits |

---

## Revenue and content decisions — proposed 10 Dec 2026

Status: **partially implemented 10 Dec 2026**; design/IA, legal name, sponsor tiers and
content-source policy are confirmed. Team additions and entity/tax status remain open.

| ID | Decision | Why | Owner | Status |
|---|---|---|---|---|
| D-08 | **Revenue-first IA.** Header carries Book the Drive and Donate; Drive and sponsorship are surfaced above institutional content; every page has one revenue CTA. | The site currently routes attention to Contact instead of bookings or sponsorships. | Hal | In progress — header, hero, mobile bar, app page and Drive quote form done |
| D-09 | **Two sponsor tracks.** Program/player sponsorship keeps the older $75k / $55k / $40k / $25k structure; event sponsorship uses $500–$10k; the $2.5k–$10k website tiers are retired. Prices stay off the public site. | Three conflicting tier systems are live in the source material. Owner confirmed the older tiers on 2026-12-10. | Lauren / Hal | Approved internally — no public prices |
| D-10 | **The app is live.** `/app` promotes the App Store and Google Play listings, QR code and feature story; no “coming soon” state. | Both listings are live and the current page is wrong. | Hal | Implemented |
| D-11 | **State Fair becomes an event page** with volunteer signup and sponsor CTA. If the 2026 event is past, the page is a recap and 2027 template. | The volunteer sheet is an operational asset with no public funnel. | Hal | Implemented — 2026 recap + next-year interest list |
| D-12 | **Hero route A.** Full-bleed real footage with a solid angled copy panel; poster-only on mobile; 8–12s three-beat loop. | Copy is competing with the video; the current loop is vehicle-led and heavy. | Hal | Implemented first pass — new footage pending |
| D-13 | **Legal name is Disinvested Youth Gaming Initiative.** Entity/tax status remains separate and unresolved; tax copy stays unchanged per owner. | Owner confirmed the legal name 2026-12-10; App Store still says “Developed.” | Hal | Name approved; entity/tax pending |
| D-14 | **The 2026 build-kit design and current IA remain authoritative.** The Website Outline is a content source only; do not adopt Goldman/Golos, gradients, rounded 210×84 buttons or the six-page IA. | The outline is a legacy WordPress brief with 2025 goals; the current site is the 2026 rebuild. | Hal | Approved 2026-12-10 |
| D-15 | **New team members are not published until the review.** Kate, Malcolm and Joseph are pending; Crystal is unconfirmed. Old-logo shirts/truck in the new photos need a decision. | Roles, bios and brand fit are not confirmed. | Hal | Pending team review |

Supporting artifacts:

- `spec/content-register.md` — canonical facts and status.
- `spec/asset-manifest.md` — photo/logo shortlist and rights.
- `docs/revenue-ia.md` — page map and funnel.
- `docs/hero-video-spec.md` — storyboard and technical spec.




## D-16 — Warm, rounded visual system (2026-12-11)

The Drive site's warm charcoal, sentence-case, rounded language is now the
site-wide system, carrying the DYGI logo and orange.

- Base `#12100F`; panel `#1A1715`; line `#2C2622`.
- **Manrope** 400–800 for display, headings and labels; **Inter** 400–600 for body.
- Headings are sentence case; the old all-caps Anton/Tektur treatment is retired.
- Cards and buttons use 16px / 12px rounded surfaces; the hard cut-corner clip is retired.
- Pixel truck/road signature under the home hero and on the Drive page; static under reduced motion.
- The Drive page keeps the `drive.dygi.org` offer summary and pricing while the
  booking itself hands off to the product site.
- Pricing on the Drive page is copied from the live product site and remains
  **pending confirmation** before launch.

## D-17 — Dynamic hero reel

The 5-second two-shot from 937A5041 read as a still at hero size. The hero uses a
6-second cut from the existing 91-second hero-reel-full.mp4 (truck exterior →
PC interior → racing), encoded at 1280×720 / 942 KB with a 1600×900 poster. The
static cut remains as a fallback asset.
