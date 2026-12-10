import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { getLocations, type LocationItem } from '@/lib/sanity/content';

export const metadata: Metadata = {
  title: 'Locations',
  description:
    'Find a DYGI program near you. We deliver in partner community spaces across Minneapolis and Saint Paul.',
  alternates: { canonical: '/locations' },
};

export const revalidate = 300;

/** Public locations from the build-kit (addresses pending Hal's confirmation). */
const fallbackLocations: LocationItem[] = [
  {
    _id: 'l1',
    name: 'Little Earth Boys & Girls Club',
    partner: 'DYGI Academy',
    address: { line1: '2495 18th Ave S', city: 'Minneapolis', region: 'MN', postalCode: '55404' },
  },
  {
    _id: 'l2',
    name: 'YWCA St. Paul',
    partner: 'DYGI Hub · coming soon',
    address: { line1: '375 Selby Ave', city: 'St. Paul', region: 'MN', postalCode: '55102' },
  },
  {
    _id: 'l3',
    name: 'Jerry Gamble Boys & Girls Club',
    partner: 'DYGI Academy',
    address: { line1: 'Address to confirm', city: 'Minneapolis', region: 'MN', postalCode: '' },
  },
  {
    _id: 'l4',
    name: 'Phyllis Wheatley Community Center',
    partner: 'Programme to confirm',
    address: { line1: '1301 N. 10th Ave', city: 'Minneapolis', region: 'MN', postalCode: '55411' },
  },
  {
    _id: 'l5',
    name: 'The Sanneh Foundation',
    partner: 'Programme to confirm',
    address: { line1: '2090 Conway St', city: 'St. Paul', region: 'MN', postalCode: '55119' },
  },
];

function formatAddress(location: LocationItem): string {
  const a = location.address;
  if (!a) return '';
  return [a.line1, a.city, a.region, a.postalCode].filter(Boolean).join(', ');
}

export default async function LocationsPage() {
  const fromCms = await getLocations();
  const locations = fromCms.length > 0 ? fromCms : fallbackLocations;

  return (
    <>
      <PageHeader
        eyebrow="Locations"
        title="Where we work"
        intro="We deliver programs in partner community spaces across Minneapolis and Saint Paul."
      />

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="sr-only">Partner locations</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => {
            const address = formatAddress(location);
            const mapHref =
              location.mapUrl ??
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${location.name} ${address}`,
              )}`;

            return (
              <li key={location._id} className="flex flex-col cut border border-line p-6">
                <h3 className="font-label text-lg font-semibold normal-case">{location.name}</h3>
                {location.partner ? (
                  <p className="mt-1 text-sm text-muted">With {location.partner}</p>
                ) : null}
                {address ? <p className="mt-3 text-sm text-muted">{address}</p> : null}
                {location.hours ? <p className="mt-1 text-sm text-muted">{location.hours}</p> : null}
                <a
                  href={mapHref}
                  className="mt-4 text-sm font-semibold text-link underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Directions
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaBand
        title="Want DYGI in your space?"
        body="We partner with schools, community centres, and clubs to bring programs to where youth already are."
        primaryHref="/partner"
        primaryLabel="Partner with us"
        secondaryHref="/programs"
        secondaryLabel="See programs"
      />
    </>
  );
}
