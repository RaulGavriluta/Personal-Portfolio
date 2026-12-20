export function formatExperienceDate(value: string): string {
  const [year, month] = value.split('-').map(Number);

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1));
}

export function formatExperiencePeriod(startedAt: string, endedAt?: string): string {
  const start = formatExperienceDate(startedAt);

  if (!endedAt || startedAt === endedAt) {
    return start;
  }

  const end = formatExperienceDate(endedAt);

  if (startedAt.slice(0, 4) === endedAt.slice(0, 4)) {
    return `${start.split(' ')[0]} — ${end}`;
  }

  return `${start} — ${end}`;
}
