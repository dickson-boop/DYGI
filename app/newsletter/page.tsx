import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { getPosts } from '@/lib/sanity/content';
import { formatDate } from '@/lib/format';

export const metadata: Metadata = {
  title: 'News',
  description:
    'Updates from DYGI — program milestones, community events, and stories from the young people we serve.',
  alternates: { canonical: '/newsletter' },
};

export const revalidate = 300;

export default async function NewsPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHeader
        eyebrow="News"
        title="What we have been up to"
        intro="Updates on esports, coding workshops, game design, AI, and our growing community."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        {posts.length > 0 ? (
          <ul className="divide-y divide-line border-y border-line">
            {posts.map((post) => (
              <li key={post._id} className="py-6">
                <article>
                  <h2 className="font-display text-xl font-bold">
                    <Link href={`/newsletter/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  {post.excerpt ? <p className="mt-2 text-muted">{post.excerpt}</p> : null}
                  <p className="mt-3 text-sm text-muted">
                    {post.authorName ? <span>{post.authorName} · </span> : null}
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-line p-8">
            <h2 className="font-display text-xl font-bold">Stories are on their way</h2>
            <p className="mt-2 max-w-xl text-muted">
              We are migrating our archive. In the meantime, follow along on social or get in touch —
              we are happy to share what we are working on.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact-dygi"
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
              >
                Contact us
              </Link>
              <Link
                href="/events"
                className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold hover:bg-line/60"
              >
                See events
              </Link>
            </div>
          </div>
        )}
      </section>

      <CtaBand
        title="Bring a program to your community"
        body="We work with schools, clubs, and community centres across the Twin Cities."
        primaryHref="/partner"
        primaryLabel="Partner with us"
        secondaryHref="/donate"
        secondaryLabel="Support our work"
      />
    </>
  );
}
