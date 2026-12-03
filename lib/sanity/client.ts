import { createClient, type SanityClient } from '@sanity/client';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';
const token = process.env.SANITY_API_TOKEN;

/**
 * True when a Sanity project is configured. Pages must render a static fallback
 * when this is false, so the site builds and deploys before credentials exist.
 */
export const isSanityConfigured = projectId.length > 0;

export const sanity: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-10-01',
      useCdn: !token,
      token,
    })
  : null;
