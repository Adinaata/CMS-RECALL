export function formatRelativeDate(dateInput) {
  if (!dateInput) return 'Belum dijadwalkan';
  const target = new Date(dateInput);
  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return 'Due today';
  if (diffDays === 1) return 'Besok';
  return `${diffDays} hari lagi`;
}

export function formatShortDate(dateInput) {
  if (!dateInput) return '-';
  return new Date(dateInput).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
