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
    // Guard: never redirect to the same normalised path. Without this, rules like
    // "/events/" -> "/events" match a request for "/events" and loop forever.
    if (normalize(rule.destination) === target) return false;
    return true;
  });

  if (!match) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = match.destination;
  url.search = search;

  return NextResponse.redirect(url, 301);
}

export const config = {
  // Skip static assets so middleware never interferes with the build output.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
