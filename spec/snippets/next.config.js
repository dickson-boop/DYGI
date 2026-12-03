/**
 * next.config.js — redirect rules for the DYGI rebuild (v2)
 *
 * Source of truth: ../redirects.json — regenerate from it rather than
 * hand-editing this file. FR-09: every legacy URL returns a 301.
 * Host note: apex dygi.org must keep 307-ing to www.dygi.org. Do not add a
 * canonical-host redirect here; that behaviour is configured at the Vercel
 * domain level and must not be broken (NFR-08).
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      // legacy about
      { source: '/aboutdygi', destination: '/about-dygi', permanent: true },
      { source: '/aboutdygi/', destination: '/about-dygi', permanent: true },
      { source: '/about', destination: '/about-dygi', permanent: true },
      { source: '/about/', destination: '/about-dygi', permanent: true },
      { source: '/about/team', destination: '/dygi-team', permanent: true },
      { source: '/about/sponsors', destination: '/get-involved', permanent: true },
      // team + sponsors (live slugs kept)
      { source: '/team', destination: '/dygi-team', permanent: true },
      { source: '/team/', destination: '/dygi-team', permanent: true },
      { source: '/sponsors', destination: '/get-involved', permanent: true },
      { source: '/sponsors/', destination: '/get-involved', permanent: true },
      { source: '/meet-the-team', destination: '/dygi-team', permanent: true },
      { source: '/invest', destination: '/get-involved', permanent: true },
      // contact
      { source: '/contact', destination: '/contact-dygi', permanent: true },
      { source: '/contact/', destination: '/contact-dygi', permanent: true },
      { source: '/contact/business', destination: '/contact-dygi/business', permanent: true },
      { source: '/contact/enroll', destination: '/contact-dygi/enroll', permanent: true },
      // updates
      { source: '/updates', destination: '/newsletter', permanent: true },
      { source: '/updates/news', destination: '/newsletter', permanent: true },
      { source: '/updates/events', destination: '/events', permanent: true },
      { source: '/newsletter/', destination: '/newsletter', permanent: true },
      { source: '/events/', destination: '/events', permanent: true },
      // placeholder post that must never be public again
      {
        source: '/custom-built-blog-post-in-the-supertheme-phoenix',
        destination: '/newsletter',
        permanent: true,
      },
      {
        source: '/custom-built-blog-post-in-the-supertheme-phoenix/',
        destination: '/newsletter',
        permanent: true,
      },
      // misc
      { source: '/home', destination: '/', permanent: true },
    ];
  },
};

module.exports = nextConfig;
