import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

/**
 * FR-15: no robots.txt exists in production today (the SPA returns HTML for it).
 * This generates a real one.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
