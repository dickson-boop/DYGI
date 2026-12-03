import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { publicRoutes } from '@/lib/routes';

/**
 * FR-15: replaces the live sitemap that currently contains a single URL with
 * lastmod 2025-01-14. Every public route is listed from one source of truth.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route.href === '/' ? '' : route.href}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route.href === '/' ? 1 : 0.7,
  }));
}
