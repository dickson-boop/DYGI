import { sanity } from './client';

/**
 * List/detail data access for the CMS-driven pages.
 * Every getter returns an empty result when Sanity is unconfigured or
 * unreachable, so pages can render a designed fallback instead of failing.
 */

export type TeamMember = {
  _id: string;
  name: string;
  role?: string | null;
  altText?: string | null;
};

export type SponsorItem = {
  _id: string;
  name: string;
  tier?: string | null;
  url?: string | null;
};

export type LocationItem = {
  _id: string;
  name: string;
  partner?: string | null;
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    region?: string;
    postalCode?: string;
  } | null;
  hours?: string | null;
  mapUrl?: string | null;
};

export type PostSummary = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  publishedAt: string;
  authorName?: string | null;
};

export type EventItem = {
  _id: string;
  title: string;
  slug: string;
  start: string;
  end?: string | null;
  locationName?: string | null;
};

export type ProgramItem = {
  _id: string;
  name: string;
  slug: string;
  type?: string | null;
  summary?: string | null;
  ageRange?: string | null;
  status?: string | null;
};

async function list<T>(query: string, params: Record<string, unknown> = {}): Promise<T[]> {
  if (!sanity) return [];
  try {
    return (await sanity.fetch<T[]>(query, params)) ?? [];
  } catch {
    return [];
  }
}

async function one<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!sanity) return null;
  try {
    return (await sanity.fetch<T | null>(query, params)) ?? null;
  } catch {
    return null;
  }
}

const EVENT_FIELDS = `_id, title, "slug": slug.current, start, end, "locationName": location->name`;
const PROGRAM_FIELDS = `_id, name, "slug": slug.current, type, summary, ageRange, status`;

export const getTeam = () =>
  list<TeamMember>(
    `*[_type == "teamMember" && status == "current"] | order(coalesce(order, 999) asc, name asc) { _id, name, role, altText }`,
  );

export const getSponsors = () =>
  list<SponsorItem>(`*[_type == "sponsor" && status == "active"] | order(name asc) { _id, name, tier, url }`);

export const getLocations = () =>
  list<LocationItem>(
    `*[_type == "location" && status == "active"] | order(name asc) { _id, name, partner, address, hours, mapUrl }`,
  );

export const getPosts = () =>
  list<PostSummary>(
    `*[_type == "post"] | order(publishedAt desc)[0...24] { _id, title, "slug": slug.current, excerpt, publishedAt, "authorName": author->name }`,
  );

export const getPost = (slug: string) =>
  one<PostSummary>(
    `*[_type == "post" && slug.current == $slug][0] { _id, title, "slug": slug.current, excerpt, publishedAt, "authorName": author->name }`,
    { slug },
  );

export const getUpcomingEvents = () =>
  list<EventItem>(
    `*[_type == "event" && defined(start) && dateTime(start) >= dateTime(now())] | order(start asc) { ${EVENT_FIELDS} }`,
  );

export const getPastEvents = () =>
  list<EventItem>(
    `*[_type == "event" && defined(start) && dateTime(start) < dateTime(now())] | order(start desc)[0...12] { ${EVENT_FIELDS} }`,
  );

export const getEvent = (slug: string) =>
  one<EventItem>(`*[_type == "event" && slug.current == $slug][0] { ${EVENT_FIELDS} }`, { slug });

export type ProductItem = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  shippingProfile?: string | null;
};

export const getProducts = () =>
  list<ProductItem>(
    `*[_type == "product" && status == "active"] | order(name asc) { _id, name, "slug": slug.current, price, shippingProfile }`,
  );

export const getPrograms = (type?: 'academy' | 'bootcamp' | 'tech_hub' | 'drive') =>
  type
    ? list<ProgramItem>(
        `*[_type == "program" && status != "archived" && type == $type] | order(name asc) { ${PROGRAM_FIELDS} }`,
        { type },
      )
    : list<ProgramItem>(
        `*[_type == "program" && status != "archived"] | order(name asc) { ${PROGRAM_FIELDS} }`,
      );
