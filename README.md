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
- Hard blocker: `T-02` — Vercel owner of record (GitHub repo now resolved)
- Application code: **not yet scaffolded**

## Repo conventions

- **Never commit secrets.** Use `.env.local` (gitignored); variable names live in
  [`spec/snippets/env.example`](./spec/snippets/env.example).
- **Redirect rules** live in `next.config.js`, generated from and 1:1 with
  [`spec/redirects.json`](./spec/redirects.json).
- **Canonical URL** comes from `NEXT_PUBLIC_SITE_URL` — never hardcode a domain
  in source, so the future `.com` migration is a config change.
- This repository is **public**. Treat it as such: no client data, no youth data,
  no credentials, no private documents.
