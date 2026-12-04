'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { publicRoutes } from '@/lib/routes';

/**
 * Lightweight client-side route search.
 * Satisfies FR-09's "404 page must offer search" without needing a server-side
 * search index. Replace with CMS-backed search when content volume justifies it.
 */
export function SiteSearch() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return publicRoutes
      .filter((route) => `${route.label} ${route.href}`.toLowerCase().includes(needle))
      .slice(0, 6);
  }, [query]);

  return (
    <div className="w-full max-w-md">
      <label htmlFor="site-search" className="sr-only">
        Search the site
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search the site…"
        className="w-full border border-line bg-canvas px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
      />
      {query.trim() ? (
        <ul className="mt-2 divide-y divide-line border border-line text-sm">
          {results.length > 0 ? (
            results.map((route) => (
              <li key={route.href}>
                <Link href={route.href} className="block px-3 py-2.5 hover:bg-panel">
                  {route.label}
                </Link>
              </li>
            ))
          ) : (
            <li className="px-3 py-2.5 text-muted">
              No matches. Try “Drive”, “Store”, or “Contact”.
            </li>
          )}
        </ul>
      ) : null}
    </div>
  );
}
