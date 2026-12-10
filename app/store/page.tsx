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

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        {products.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product._id} className="flex flex-col cut border border-line p-6">
                <h2 className="font-label text-lg font-semibold normal-case">{product.name}</h2>
                <p className="mt-2 text-sm text-muted">
                  {product.shippingProfile === 'digital'
                    ? 'Digital delivery'
                    : product.shippingProfile === 'pickup_only'
                      ? 'Pickup only'
                      : 'Ships within the US'}
                </p>
                <p className="mt-4 font-label text-xl font-semibold normal-case">
                  ${product.price.toFixed(2)}
                </p>
                <p className="mt-4 text-sm text-muted">
                  Checkout opens at launch —{' '}
                  <Link href="/contact-dygi/business" className="font-semibold text-link underline">
                    get in touch
                  </Link>{' '}
                  to order now.
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="cut border border-line p-8">
            <h2 className="font-label text-xl font-semibold normal-case">Merch is on the way</h2>
            <p className="mt-2 max-w-xl text-muted">
              Our store opens with the launch. Want to be told first? Send a note and we will let you
              know the moment it is live.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact-dygi/business"
                className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
              >
                Notify me
              </Link>
              <Link
                href="/donate"
                className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-ink transition-colors hover:border-accent"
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
