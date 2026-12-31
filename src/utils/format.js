export function formatPercent(completed, total) {
  if (!total || total <= 0) return '0%';
  return `${Math.round((completed / total) * 100)}%`;
}

export function formatShortDate(isoDate) {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
