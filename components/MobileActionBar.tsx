import Link from 'next/link';

/**
 * Phone-only sticky action bar (build-kit: Call / Chat / Book Drive).
 * 64px targets, sits above the safe area, hidden from lg up.
 */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-canvas lg:hidden"
    >
      <a
        href="tel:+16512406366"
        className="flex min-h-16 items-center justify-center font-label text-[13px] font-bold uppercase tracking-[0.06em] text-ink"
      >
        Call
      </a>
      <Link
        href="/contact-dygi"
        className="flex min-h-16 items-center justify-center border-l border-line font-label text-[13px] font-bold uppercase tracking-[0.06em] text-ink"
      >
        Chat
      </Link>
      <Link
        href="/dygi-drive"
        className="flex min-h-16 items-center justify-center bg-accent font-label text-[13px] font-bold uppercase tracking-[0.06em] text-[#0B0B0C]"
      >
        Book Drive
      </Link>
    </nav>
  );
}
