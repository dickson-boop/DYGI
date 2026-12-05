import { NextResponse, type NextRequest } from 'next/server';
import rules from './redirects.json';

/**
 * Legacy redirects (FR-09). Implemented here rather than in next.config.js
 * because Next's redirects() emits 308 for `permanent: true`, while the
 * acceptance criteria require a literal 301.
 *
 * Single source of truth: ./redirects.json (mirrors spec/redirects.json).
 */

function normalize(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.replace(/\/+$/, '');
  }
  return pathname;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const target = normalize(pathname);

  const match = rules.redirects.find((rule) => {
    if (normalize(rule.source) !== target) return false;
    // Guard: never redirect a slashless request to the same normalised path.
    // Without this, rules like "/events/" -> "/events" match a request for
    // "/events" and loop forever. The slash request itself ("/events/") SHOULD
    // match so it gets the spec's literal 301 to the canonical path.
    if (normalize(rule.destination) === target) return pathname !== target;
    return true;
  });

  if (!match) {
    // No legacy rule: restore Next's normal behaviour (308 to the slashless
    // path) now that skipTrailingSlashRedirect has disabled the built-in pass.
    // NOTE: build the target URL with `new URL`, not nextUrl.clone() — a cloned
    // NextURL remembers the request's trailing slash and re-appends it on
    // format(), which turns "/newsletter/" into a redirect to itself.
    if (pathname !== target) {
      return NextResponse.redirect(new URL(target + search, request.url), 308);
    }
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL(match.destination + search, request.url), 301);
}

export const config = {
  // Skip static assets so middleware never interferes with the build output.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
