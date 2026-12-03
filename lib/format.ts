export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/Chicago',
  });
}

export function formatDateTime(iso: string, endIso?: string | null): string {
  const start = new Date(iso);
  const date = formatDate(iso);
  const time = start.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Chicago',
  });

  if (!endIso) return `${date} · ${time} CST`;

  const end = new Date(endIso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Chicago',
  });

  return `${date} · ${time} – ${end} CST`;
}
