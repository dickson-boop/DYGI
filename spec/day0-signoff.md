# Day 0 Sign-off — DYGI Rebuild v2

One page to send to DYGI. Each row needs a written answer; "we'll sort it later"
is not an answer, because each one silently becomes a Day 2 surprise.

**Sign-off owner:** ______________________  **Date:** ____________

| # | Question | Who answers | Where the answer lands | Blocks |
|---|---|---|---|---|
| 1 | Which **GitHub org** owns the new repo, and is **DYGI the Vercel owner of record** (the account that deployed on 2026-12-02 at 08:56)? | DYGI / Steven | `T-02`; `architecture.json` → `hosting_and_dns` | **T-06 — hard block** |
| 2 | Three verified impact metrics — **certifications, site partnerships, youth served** — with the reporting period and the source system. If not available, confirm "ship toggled off". | Hal Reynolds | `Metric` docs + `SiteSettings.metricsSectionToggle` | Content only (D-07 makes it non-blocking) |
| 3 | **Legal organisation name** from the 501(c)(3) determination letter or Form 990. Is it "Disinvested" or "Developed"? | DYGI | `SiteSettings.legalName` + footer + App Store copy review | Copy only |
| 4 | Is the **Google Play listing live**? Paste the URL from Play Console (not from a third-party case study). | DYGI | `T-04`, `/app` | App page link only |
| 5 | **App promo video** with captions — available, or confirm "not available" so the designed placeholder is used? | DYGI | `T-04`, `/app` | App page media only |
| 6 | **Store operations owner** and **analytics owner** — named humans, not roles. | DYGI | `tasks.json` → `post_launch_owners` | `T-24` |
| 7 | **Booking & refund policy**: is the deposit refundable, and until when? (Draft default: refundable until 7 days before.) | Steven / Hal | `/terms` + Stripe settings | `T-20` |
| 8 | **Store fulfilment**: ship items, pickup at a Location, or digital only? | Store owner | `Product.shippingProfile` + `T-14` | `T-14` behaviour |
| 9 | **Seed the three booking packages** — name, price, deposit for each of the three existing HubSpot payment-link tiers. | Steven | `BookingPackage` docs | `T-11` content |
| 10 | **Availability authority**: who opens/closes Drive availability windows in Sanity Studio? | Steven | Studio roles (`editor`) | `T-11` operations |

---

## What "signed off" means

- Rows 1, 2, 3, 4, 7, 8, 9 have written answers.
- Rows 5 and 6 may be answered "not available" / "TBD" — but the answer must be
  written down so the rebuild ships a designed placeholder rather than a broken
  element.
- `design.md` and `redirects.json` are approved as written.

**Approved by (DYGI):** ______________________  **Date:** ____________
**Accepted by (build):** ______________________  **Date:** ____________
