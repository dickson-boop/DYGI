# DYGI Website Rebuild — Design (v2)

Information architecture, route map, booking flow, and 404 behaviour.
Depends on `decisions.md`. Implements `requirements.md`.

---

## 1. Navigation (keeps live slugs — default #10)

```text
Logo → Home                                            /
  Programs ▾                                          /programs
    Academies                                         /programs/academies
    Bootcamps                                         /programs/bootcamps
    Locations                                         /locations
  DYGI Drive                                          /dygi-drive
  Store                                               /store
  DYGI App                                            /app
  About Us ▾                                          /about-dygi
    Mission & Impact                                  /about-dygi
    DYGI Team                                         /dygi-team
    Sponsors                                          /get-involved
  Updates ▾
    News                                              /newsletter
    Events                                            /events
  Donate                                              /donate
  Contact                                             /contact-dygi
```

Footer: the same links plus `/privacy`, `/terms`, `/accessibility`,
`/safeguarding`, social profiles, and the legal name as registered.

Rationale for keeping `/about-dygi`, `/dygi-team`, `/get-involved`,
`/contact-dygi`: Search Console already knows them, and renaming buys nothing.
The v1 document's prettier slugs (`/about`, `/about/team`, `/contact`) are
rejected in `decisions.md`.

---

## 2. Route map

| Route | Type | Primary conversion | Data source |
|---|---|---|---|
| `/` | Home | Book Drive / Shop / Enroll | Page + Events + Products |
| `/programs` | Program hub | Enroll / find location | Programs + Locations |
| `/programs/academies` | Program listing | Register interest | Programs |
| `/programs/bootcamps` | Program listing | Register interest | Programs |
| `/locations` | Location directory | Find location | Locations (+ Mapbox) |
| `/locations/[slug]` | Location detail (v1.1) | Directions / book | Location + Programs |
| `/dygi-drive` | Service + booking | Book / Inquire | BookingPackages + AvailabilityWindows |
| `/store` | Catalogue | Purchase | Products |
| `/store/[slug]` | Product detail | Buy now (Stripe) | Product |
| `/app` | App landing | Download | App metadata + video |
| `/about-dygi` | Mission & impact | Donate / Partner | Page + Metrics (toggle) |
| `/dygi-team` | Team directory | Contact | TeamMembers |
| `/get-involved` | Sponsor recognition | Sponsor inquiry | Sponsors + Form |
| `/newsletter` | Post listing | Read / Subscribe | Posts |
| `/newsletter/[slug]` | Post detail | Share / Subscribe | Post |
| `/events` | Event listing | Register | Events (derived status) |
| `/events/[slug]` | Event detail | Register | Event |
| `/contact-dygi` | Contact hub | Route inquiry | — |
| `/contact-dygi/business` | Business form | Submit | Form + HubSpot |
| `/contact-dygi/enroll` | Youth/family form | Submit | Form + HubSpot |
| `/donate` | Donation | Donate | Stripe |
| `/privacy` | Legal | — | Static |
| `/terms` | Legal (incl. booking & refund policy) | — | Static |
| `/accessibility` | Legal | — | Static |
| `/safeguarding` | Legal / trust | — | Static |
| `/book/success`, `/book/cancelled` | Booking return states | — | Booking |
| `/checkout/success`, `/checkout/cancelled` | Store return states | — | Order |
| `/404` (not-found) | Error | Search / top links | — |

---

## 3. `/dygi-drive` page structure (D-06)

1. **Hero** — what the Drive is, one real photo, one sentence.
2. **Packages** — `BookingPackage` cards: name, price, deposit, inclusions.
3. **CTA 1 — "Check available dates"** (self-serve). If no open
   `AvailabilityWindow` exists, this block renders: *"No dates currently open —
   send an inquiry and we'll be in touch."* and the inquiry form anchor.
4. **CTA 2 — "For schools & organisations"** → inquiry form (FR-19).
5. **How it works**, **FAQ** (age range, supervision, what's included, travel
   radius), **photos**, **sponsor wall** (existing `sponsor-dygi-drive` assets).

### Self-serve flow

```text
/dygi-drive
  → select location
  → select date (from open windows only)
  → select window (capacity remaining > 0)
  → select package (price + deposit, per-location override applied)
  → details form (guardian name/email/phone, youth name(s)/age(s), notes)
  → consent (terms + privacy + photo consent, version logged)
  → POST /api/booking/hold      → creates Booking(status=pending_payment), atomic capacity check
  → POST /api/booking/checkout  → Stripe Checkout session, metadata.bookingId
  → redirect to Stripe
---

## 4. Booking state machine

```text
                 ┌──────────────┐
   inquiry ─────▶│  inquiry     │  (org track only; lives in HubSpot)
                 └──────────────┘

   family flow:
   ┌─────────────────┐   stripe session created
   │ pending_payment │◀──────────────────────────┐
   └────────┬────────┘                           │
            │ 15 min elapsed, no webhook          │
            ▼                                     │
      ┌───────────┐                               │
      │ expired   │  capacity released            │
      └───────────┘                               │
            │ webhook: checkout.session.completed │
            ▼                                     │
      ┌───────────┐                               │
      │ confirmed │───────────────────────────────┘
      └─────┬─────┘
            │ staff action (Sanity Studio)
      ┌─────┼──────────┬───────────┐
      ▼     ▼          ▼           ▼
  completed cancelled  no_show   (refund: manual in Stripe)
```

**Concurrency rule (do not simplify this away).** Two families can reach
checkout for the same last slot. Therefore:

1. `POST /api/booking/hold` performs an atomic capacity check and creates the
   `Booking` with `status=pending_payment` **before** any Stripe session exists.
2. Capacity is computed as
   `window.capacity − count(bookings where status in [pending_payment, confirmed])`.
3. If capacity is `0`, return `409` and the UI shows the next open window or the
   inquiry fallback.
4. A scheduled job (or lazy sweep on read) expires `pending_payment` rows older
   than 15 minutes, releasing capacity.

---

## 5. Availability model (staff-gated)

`AvailabilityWindow` documents in Sanity Studio:

| Field | Purpose |
|---|---|
| `location` | Reference to a Location |
| `date` | Service date |
| `startTime` / `endTime` | Free-form window (no fixed durations) |
| `capacity` | Parties that fit in this window (default 1) |
| `packages` | Which BookingPackages are offered in this window |
| `notes` | Internal only |

Rules: past dates are hidden automatically; windows with remaining capacity `0`
are shown disabled; staff create windows as far ahead as they like. When **no**
future windows exist, the page renders the inquiry prompt (FR-04).

---

## 6. Organisation inquiry flow

```text
/dygi-drive → "For schools & organisations"
  → form: organisation, contact name, email, phone, venue + address,
          preferred date range, headcount, goals/notes, consent
  → POST /api/inquiry/drive
      ├─ HubSpot: Contact + Deal in "Drive Bookings" pipeline (stage: New Inquiry)
      ├─ Resend: confirmation to submitter + notification to staff
      └─ graceful failure: store submission, email staff, show success
  → success page with Steven's meetings link (optional next step)
```

---

## 7. Store flow (D-01)

```text
/store  → product grid (CMS Product, status=active)
/store/[slug] → detail + "Buy" button
  → POST /api/store/checkout → Stripe Checkout session (line item = product price)
  → /checkout/success | /checkout/cancelled
  → Stripe webhook checkout.session.completed
      ├─ Resend: order notification to staff
      ├─ (optional) Resend: receipt is sent by Stripe automatically
      └─ GA4/Plausible: store_purchase
```

No cart, no stock counts. `shippingProfile` decides whether Stripe Checkout
collects a shipping address (standard) or not (pickup/digital).

---

## 8. Contact split (FR-06)

| Route | Destination | Consent text | Confirmation |
|---|---|---|---|
| `/contact-dygi/business` | partnerships@ mailbox + HubSpot partnerships pipeline | Business contact consent | Yes |
| `/contact-dygi/enroll` | programs@ mailbox + HubSpot enrollment pipeline | Guardian + youth-data consent | Yes |

---

## 9. 404 behaviour (FR-09)

The 404 page carries: a short message, a search field, and top links (Home,
DYGI Drive, Store, Events, Contact). It must be a real `not-found` route —
today the SPA returns the homepage for unknown paths, which hides broken links
instead of surfacing them.

---

## 10. Content-integrity rules

- **Events:** `status` is derived, never stored as "upcoming". An event without
  an end time either gets a derived end (`start + 2h`) or is blocked from
  publishing. This kills the "December 23, 2026 — 8:28 AM -" class of bug.
- **Metrics:** section renders only with `sectionToggle = true` **and** at least
  one `verified` metric (FR-16).
- **Posts:** 17 existing posts keep their slugs and authors; no migration.

---

## 11. Responsive and interaction notes

Breakpoints 360 / 768 / 1024 / 1440. Booking and checkout are mobile-first —
most family bookings will happen on a phone. Every interactive control is
keyboard reachable with a visible focus ring; the booking flow is a single
linear path with a persistent summary of the chosen package, date, and deposit.

