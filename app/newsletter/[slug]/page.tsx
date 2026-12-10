import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost } from '@/lib/sanity/content';
import { formatDate } from '@/lib/format';

export const revalidate = 300;

type Params = { params: { slug: string } };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: 'Story not found' };

  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    alternates: { canonical: `/newsletter/${post.slug}` },
  };
}

export default async function PostPage({ params }: Params) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <p className="font-label text-xs normal-case tracking-[0.08em] text-muted">News</p>
      <h1 className="mt-2 font-display text-4xl normal-case">{post.title}</h1>
      <p className="mt-3 text-sm text-muted">
        {post.authorName ? <span>{post.authorName} · </span> : null}
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      </p>

      {post.excerpt ? <p className="mt-6 text-lg text-muted">{post.excerpt}</p> : null}

      {/*
        Rich-text body rendering arrives with @portabletext/react in the next pass.
        Until then the detail page shows the excerpt rather than a broken layout.
      */}
      <div className="mt-8 cut border border-line bg-line/20 p-6 text-sm text-muted">
        Full story text is being migrated into the new content model. Check back shortly, or{' '}
        <Link href="/contact-dygi" className="font-semibold text-link underline">
          get in touch
        </Link>{' '}
        for details.
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/newsletter"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-ink transition-colors hover:border-accent"
        >
          ← All news
        </Link>
        <Link
          href="/donate"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Support DYGI
        </Link>
      </div>
    </article>
  );
}
