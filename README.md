# DYGI Website Rebuild

Source of truth for the DYGI website rebuild (v2).

| | |
|---|---|
| **Shipping domain** | https://www.dygi.org (live today, apex 307 → www) |
| **Future domain** | `dygi.com` — **not yet owned** (parked/for sale). Migration is a later phase; nothing here depends on it. |
| **Stack** | Next.js (App Router) · Sanity `pz57gj4b` · HubSpot · Stripe · Resend · Vercel |
| **Spec package** | [`spec/`](./spec/README.md) |

## Start here

1. [`spec/decisions.md`](./spec/decisions.md) — the decision ledger (D-01…D-07), with evidence
2. [`spec/audit-findings.md`](./spec/audit-findings.md) — live crawl of dygi.org, 2 Dec 2026
3. [`spec/requirements.md`](./spec/requirements.md) → [`spec/design.md`](./spec/design.md) →
   [`spec/content-model.yaml`](./spec/content-model.yaml) → [`spec/architecture.json`](./spec/architecture.json)
4. [`spec/tasks.json`](./spec/tasks.json) — execution backlog, T-01…T-24
5. [`spec/day0-signoff.md`](./spec/day0-signoff.md) — what DYGI still owes before Day 1

## Status

- Spec package: **complete and validated**
- Application code: **scaffolded and building**
  - Next.js 14 (App Router) + TypeScript + Tailwind
  - **Design system:** navy `#073B4C` / orange `#F28C28` / white tokens, contrast rules,
    **light + dark themes** (persisted, no flash of wrong theme),
    Space Grotesk + Inter variables (system fallback until fonts self-hosted)
  - **Navigation:** 5 groups + 2 buttons (Programs · DYGI Drive · Store · Get Involved · About
    + Contact/Donate), sticky header, mobile panel with 44px targets
  - 19 Sanity schema types mirroring `spec/content-model.yaml`
  - Home page (CMS-driven with static fallback), real 404 with search,
    generated `sitemap.xml` (19 URLs) and `robots.txt`
  - 24 legacy redirects — **literal 301s** via `middleware.ts` + `redirects.json`
- Outstanding blocker: `T-02` — **Vercel owner of record** (GitHub resolved)

## Local development

```bash
npm install
cp .env.example .env.local    # fill in as credentials arrive
npm run dev                   # http://localhost:3000
npm run build                 # verified: compiles + type-checks clean
```

The Home page renders static fallback copy while Sanity credentials are absent,
so the app builds and deploys before any secrets exist. Metrics and events only
appear when the CMS supplies verified data (FR-16 / FR-08).

## Known environment note

`npm install` on this machine is slow (registry latency) and long downloads can
drop mid-stream (`ECONNRESET`). The SWC binary must be complete (135,864,320
bytes); a truncated one fails with *"not a valid Win32 application"*. If that
happens, re-extract `@next/swc-win32-x64-msvc@14.2.33` from a verified tarball.


## Repo conventions

- **Never commit secrets.** Use `.env.local` (gitignored); variable names live in
  [`spec/snippets/env.example`](./spec/snippets/env.example).
- **Redirect rules** live in `middleware.ts` (fed by `./redirects.json`, 1:1 with
  [`spec/redirects.json`](./spec/redirects.json)) so every legacy URL is a **literal 301**.
  `next.config.js` sets `skipTrailingSlashRedirect` so slash variants like `/about/`
  reach the 301 rules; middleware re-implements the 308 slash-normalisation for
  every other path.
- **Canonical URL** comes from `NEXT_PUBLIC_SITE_URL` — never hardcode a domain
  in source, so the future `.com` migration is a config change.
- This repository is **public**. Treat it as such: no client data, no youth data,
  no credentials, no private documents.
