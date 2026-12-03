import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { getProducts } from '@/lib/sanity/content';

export const metadata: Metadata = {
  title: 'Store',
  description: 'DYGI merchandise — every purchase supports youth programs.',
  alternates: { canonical: '/store' },
};

export const revalidate = 300;

export default async function StorePage() {
  const products = await getProducts();

  return (
    <>
      <PageHeader
        eyebrow="Store"
        title="Wear the mission"
        intro="Every purchase funds equipment, mentorship, and time in community spaces."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        {products.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product._id} className="flex flex-col rounded-xl border border-line p-6">
                <h2 className="font-display text-lg font-bold">{product.name}</h2>
                <p className="mt-2 text-sm text-muted">
                  {product.shippingProfile === 'digital'
                    ? 'Digital delivery'
                    : product.shippingProfile === 'pickup_only'
                      ? 'Pickup only'
                      : 'Ships within the US'}
                </p>
                <p className="mt-4 font-display text-xl font-bold">
                  ${product.price.toFixed(2)}
                </p>
                <p className="mt-4 text-sm text-muted">
                  Checkout opens at launch —{' '}
                  <Link href="/contact-dygi/business" className="font-semibold text-orange-dark underline">
                    get in touch
                  </Link>{' '}
                  to order now.
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-line p-8">
            <h2 className="font-display text-xl font-bold">Merch is on the way</h2>
            <p className="mt-2 max-w-xl text-muted">
              Our store opens with the launch. Want to be told first? Send a note and we will let you
              know the moment it is live.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact-dygi/business"
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
              >
                Notify me
              </Link>
              <Link
                href="/donate"
                className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold hover:bg-line/60"
              >
                Donate instead
              </Link>
            </div>
          </div>
        )}
      </section>

      <CtaBand
        title="Support without shopping"
        body="A donation goes straight to programs — no shipping required."
        primaryHref="/donate"
        primaryLabel="Donate"
        secondaryHref="/get-involved"
        secondaryLabel="Sponsor DYGI"
      />
    </>
  );
}
