# Live Crawl Findings — dygi.org, 2 December 2026

Method: HTTP header inspection, raw HTML fetches, DNS resolution, JS bundle
string extraction, Archive.org snapshots, and JS-rendered page captures. All
read-only; nothing was changed on the live site.

---

## 1. What the site actually is now

| Signal | Value |
|---|---|
| Host | `Server: Vercel` |
| Apex behaviour | `dygi.org` → **307** → `https://www.dygi.org/` (for every path, including `/api/`) |
| Canonical host | `www.dygi.org` |
| Frontend | Vite-built React SPA — `<div id="root">`, `/assets/index-o3W-SMQT.js` (2.4 MB), `/assets/index-DZDuPsgX.css` |
| Server-rendered content | **None.** Unknown routes return the SPA shell, so there are no real 404s at the HTTP layer |
| Last deploy seen | `index.html` `Last-Modified: 02 Dec 2026 08:56:22 GMT` — a deploy landed the morning of this crawl |
| WordPress | **Gone.** `/wp-json/` returns the SPA shell, not JSON |

### Third-party services proven by bundle strings

| Service | Evidence | Implication |
|---|---|---|
| **Sanity** | `cdn.sanity.io`, `api.sanity.io`, `apicdn.sanity.io`, **`https://dygi-studio.sanity.studio`**, project `pz57gj4b` | CMS is already chosen and live |
| **HubSpot** | `meetings-na2.hubspot.com/steven-seley`; three `payments-na2.hubspot.com/payments/...` links; "HubSpot submission failed, but continuing with email..." | CRM + booking (meetings) + payments already in use |
| **EmailJS** | `/api/v1.0/email/send`, `dashboard.emailjs.com` strings | Forms currently fall back to EmailJS |
| **Cloudinary** | `res.cloudinary.com/dynw7lxhc/...` | Existing image pipeline |
| **Mapbox** | `api.mapbox.com`, Mapbox GL JS inline | Locations map |
| **GA4** | `googletagmanager.com/gtag/js` | Analytics already live |
| **Vercel functions** | `/api/contact`, `/api/sponsor-inquiry` | Backend endpoints exist in the deployed app |

### Evidence of an unfinished Drive feature

Bundle contains: "Book DYGI Drive", "DYGI Drive flagship",
"DYGI Drive branded vehicle - a dark van with the DYGI logo and gaming controller
icon", "Logo on DYGI Drive sponsor wall and website",
"Logo placement inside DYGI Drive vehicle", `sponsor-dygi-drive`,
`booking-heading`.

**But `/dygi-drive` serves the 404 page, and home still says
"Coming soon: DYGI Drive."** The feature was coded and never wired to a route.

---

## 2. Route status (JS-rendered, 2 Dec 2026)

| Route | Status | What renders |
|---|---|---|
| `/` | 200 | Hero "Helping youth reach greater potential", "Work that matters" (For families / For students / For donors), "What We're About", ITEMS program, **"Coming soon: DYGI Drive"**, "Upcoming Events" with 3 events |
| `/about-dygi` | 200 | Mission line, **three metric cards all rendering `0+`**, Cisco / Deloitte / IBM / SAP gamification examples, "Case for Change", social links |
| `/newsletter` | 200 | **17 posts**, Feb 2 – Oct 26 2026, authors: Hal Reynolds, Lenny Silbernagle, Dan White, David Le |
| `/events` | 200 | 3 events only (see bugs) |
| `/dygi-team` | 200 | Team page (linked from nav) |
| `/get-involved` | 200 | Sponsor / involvement page (nav labels it "Sponsors") |
| `/locations` | 200 | Locations page |
| `/contact-dygi` | 200 | Contact page (nav + footer) |
| `/dygi-drive` | **404 page** | "Looks like you took a wrong turn" |
| `/programs` | 404 shell | SPA fallback |
| `/store` | 404 shell | No storefront |
| `/app` | 404 shell | No app page |
| `/donate` | 404 shell | No donation path |
| `/privacy`, `/terms`, `/accessibility` | Missing | None linked anywhere |
| `/robots.txt` | Returns HTML | **No robots.txt exists** |
| `/sitemap.xml` | 200, `application/xml` | **One URL only** (`https://dygi.org/`), `lastmod 2025-01-14` |

---

## 3. Bugs live right now

| # | Bug | Severity | Where |
|---|---|---|---|
| 1 | **All three impact metrics render `0+`** — certifications, site partnerships, youth in programs | **Critical** (public credibility) | `/about-dygi` |
| 2 | Past events (Nov 11, Nov 21 2026) listed under **"Upcoming Events"** | High | `/`, `/events` |
| 3 | Malformed event: **"December 23, 2026 — 8:28 AM -"** with no end time | Medium | `/`, `/events` |
| 4 | `/dygi-drive` 404 while home says "Coming soon" | High | Global |
| 5 | Sitemap has 1 URL, `lastmod 2025-01-14` | High (SEO) | `/sitemap.xml` |
| 6 | No `robots.txt` | Medium | Host |
| 7 | Cisco/Deloitte/IBM/SAP examples dominate About; no DYGI-specific proof | Medium | `/about-dygi` |
| 8 | No trust pages: privacy, terms, accessibility, safeguarding | High (youth data) | Global |
| 9 | No structured data, no canonical tags, no OG metadata | High (SEO) | Global |
| 10 | Brand inconsistency: LinkedIn "disinvested-youth-gaming-initiative", App Store "Developed" | Medium | External |
| 11 | `dygidrive.com` does not resolve (NXDOMAIN) | Medium | DNS |

---

## 4. Site generations (from Archive.org + live evidence)

| Period | Site | Evidence |
|---|---|---|
| ≤ mid-2026 | **GoDaddy website builder** — nav: Home / About DYGI / Meet The Team / Invest; "Powered by GoDaddy"; cookie banner; reCAPTCHA form on "Invest" (internship/volunteer signup, **no donations**) | Snapshot 2026-07-22 of `/about-dygi`, `/invest`, `/meet-the-team` (76–115 KB pages) |
| 2026-07-22 | Vercel SPA shell already serving `www.dygi.org/` | Snapshot of `/` at that timestamp is the 1,011-byte shell |
| Nov 2026 | Site with newsletter (15+ posts), events, "Coming soon: DYGI Drive" — as described in the v1 document | v1 crawl, 2026-11-27 |
| **2026-12-02** | Same Vercel SPA; a deploy landed 08:56 that morning | This crawl |

### Team roster recovered from the July archive

- **Hal Reynolds** — President & CEO *(v1 document says "Founder & CEO" — inconsistent)*
- **Amiyah Hunter** — Chief Technology Officer
- **Alex Brewer** — VP of Finance
- Advisors: Corbin Fonville (Skillquest, "exclusive partner"), Mycal Frelix (TurnSignal),
  Sam Ndely (Minneapolis Foundation), Andrea Wood (ex-MVP Best Buy Social Impact),
  Steve Buchanan (Principal PM, Microsoft)

### Newsletter authors (live, Dec 2026)

Hal Reynolds (14 posts) · Lenny Silbernagle (3) · Dan White (1) · David Le (1).

---

## 5. Corrections to the v1 document (Nov 27)

| v1 claim | Reality (Dec 2) |
|---|---|
| "Rebuild the WordPress site" | No WordPress. Vercel + Vite SPA + Sanity |
| "CMS choice: Sanity vs Contentful" is open | Sanity is live (`pz57gj4b`) |
| "CRM: HubSpot vs Salesforce" is open | HubSpot is live (forms, meetings, payments) |
| "Commerce engine: decision required" | HubSpot Payments is the only rail; decision D-01 made |
| "168+ youth (not 190+)" | Both stale — the page renders **`0+`** |
| "Newsletter: no posts found" (audit) / "15+ posts" (v1) | **17 posts** |
| "/aboutdygi/ 404, redirect missing" | Live `/about-dygi` works; only the legacy slug needs a redirect |
| "sitemap.xml fails to fetch" | It fetches; it is simply empty (1 URL, Jan 2025) |
| "dygidrive.com fetch error" | DNS **NXDOMAIN** — the domain is gone |
| "/contact 404" | `/contact-dygi` exists and works |
| "/team 404" | `/dygi-team` exists |
| "/sponsors 404" | `/get-involved` exists (labelled "Sponsors" in nav) |
| Team page "missing" | Exists, with roster from the July archive |
| "Hal Reynolds — Founder & CEO" | July archive says **President & CEO** |

---

## 6. What this means for the rebuild

1. **The rebuild target is a frontend replacement, not a greenfield content
   project.** Sanity and HubSpot stay; 17 posts, 3 events, images, and team data
   are already there.
2. **The IA is already live** — the rebuild should keep it (default #10) and add
   the missing routes, not rename what Google has indexed.
3. **The most damaging live issue is content, not code:** `0+` on the About page.
   Fixing it is a Day 1 toggle, not a Day 3 task.
4. **Booking is the only genuinely new engineering**, and its current
   implementation is a 404 page plus an unused code path.
5. **Someone deployed at 08:56 on the crawl date.** Ownership of the Vercel
   project and repo must be confirmed before scaffolding (open item 5).


