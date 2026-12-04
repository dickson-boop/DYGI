/**
 * next.config.js — DYGI rebuild
 *
 * Redirects are NOT defined here. Next's redirects() only emits 308, and the
 * acceptance criteria require a literal 301. They live in middleware.ts, fed by
 * ./redirects.json (1:1 with spec/redirects.json).
 *
 * Host policy: apex dygi.org 307s to www.dygi.org at the Vercel domain level.
 * Do not add a canonical-host redirect in code (NFR-08).
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    // Serve AVIF/WebP where supported; sharp powers the optimizer in production.
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920, 2048, 2880],
    imageSizes: [64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
};

module.exports = nextConfig;

