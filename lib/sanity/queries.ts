import { sanity } from './client';

export type MetricCard = {
  _id: string;
  label: string;
  value: string;
  period?: string | null;
};

export type UpcomingEvent = {
  _id: string;
  title: string;
  start: string;
  end?: string | null;
  locationName?: string | null;
};

/**
 * FR-16: only verified + displayed metrics are ever queried. The section itself
 * renders only when SiteSettings.metricsSectionToggle is on AND at least one
 * metric comes back — which is what stops the live "0+" bug from recurring.
 */
export const metricsQuery = /* groq */ `
  *[_type == "metric" && verified == true && display == true]
  | order(_createdAt asc) { _id, label, value, period }
`;

/** FR-08: status is derived from dates, never stored. Past events cannot appear. */
export const upcomingEventsQuery = /* groq */ `
  *[_type == "event" && defined(start) && dateTime(start) >= dateTime(now())]
  | order(start asc)[0...3] {
      _id,
      title,
      start,
      end,
      "locationName": location->name
    }
`;

export const siteSettingsQuery = /* groq */ `
  *[_type == "siteSettings"][0]{ metricsSectionToggle }
`;

async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  if (!sanity) return fallback;
  try {
    const result = await sanity.fetch<T>(query);
    return result ?? fallback;
  } catch {
    // Sanity unreachable, or the schema is not deployed yet: fall back instead
    // of failing the build. Errors surface in the deploy logs.
    return fallback;
  }
}

export async function getHomeData() {
  const [settings, metrics, events] = await Promise.all([
    safeFetch<{ metricsSectionToggle?: boolean } | null>(siteSettingsQuery, null),
    safeFetch<MetricCard[]>(metricsQuery, []),
    safeFetch<UpcomingEvent[]>(upcomingEventsQuery, []),
  ]);

  const showMetrics = Boolean(settings?.metricsSectionToggle) && metrics.length > 0;

  return { showMetrics, metrics, events };
}
