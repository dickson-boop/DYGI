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
  // Next's built-in trailing-slash redirect (308) runs before middleware, which
  // would stop legacy URLs like "/about/" from ever reaching the 301 rules in
  // middleware.ts. Skipping it lets middleware answer those with a literal 301;
  // middleware.ts re-implements the 308 normalisation for every other path.
  skipTrailingSlashRedirect: true,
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

