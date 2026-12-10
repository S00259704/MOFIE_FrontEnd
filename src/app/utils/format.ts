export function personName(p: { firstName: string; lastName: string } | null | undefined): string {
  return p ? `${p.firstName} ${p.lastName}` : '';
}

export function doctorName(
  d: { title?: string; firstName: string; lastName: string } | null | undefined,
): string {
  return d ? `${d.title ?? 'Dr'} ${d.firstName} ${d.lastName}` : '';
}

// A date as YYYY-MM-DD in local time (the format <input type="date"> uses)
export function toISODate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

// addDays('2026-12-31', 1) -> '2027-01-01'
export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  return toISODate(new Date(y, m - 1, d + days));
}
