/**
 * Single source of truth for the public site URL.
 * Never hardcode a domain in components — the future dygi.com migration
 * (see spec/domain-strategy) must be a config change only.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.dygi.org').replace(
  /\/+$/,
  '',
);

export const siteName = 'DYGI';

/** Public-facing name. Pending the 501(c)(3) letter — see spec/day0-signoff.md #3. */
export const publicName =
  process.env.NEXT_PUBLIC_PUBLIC_NAME ?? 'Disinvested Youth Gaming Initiative';

/** Legal name shown in the footer. Same pending input as above. */
export const legalName = process.env.NEXT_PUBLIC_LEGAL_NAME ?? publicName;
