import Link from 'next/link';
import { SiteSearch } from '@/components/SiteSearch';

/**
 * FR-09: a real not-found route with search and top links.
 * The current production site returns the homepage for unknown paths, which
 * hides broken links instead of surfacing them.
 */
export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <p className="text-sm font-semibold uppercase tracking-wide text-muted">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">We couldn’t find that page</h1>
      <p className="mt-3 text-muted">
        It may have moved or the link may be out of date. Try a search, or jump to one of the
        pages below.
      </p>

      <div className="mt-8">
        <SiteSearch />
      </div>

      <nav aria-label="Top links" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <Link href="/dygi-drive" className="hover:underline">
          DYGI Drive
        </Link>
        <Link href="/store" className="hover:underline">
          Store
        </Link>
        <Link href="/events" className="hover:underline">
          Events
        </Link>
        <Link href="/contact-dygi" className="hover:underline">
          Contact
        </Link>
        <Link href="/donate" className="hover:underline">
          Donate
        </Link>
      </nav>
    </section>
  );
}
