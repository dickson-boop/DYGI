/**
 * next.config.js — DYGI rebuild
 *
 * Redirects are 1:1 with spec/redirects.json (FR-09). Each must be a 301.
 * Host policy: apex dygi.org 307s to www.dygi.org at the Vercel domain level.
 * Do not add a canonical-host redirect here (NFR-08).
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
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
