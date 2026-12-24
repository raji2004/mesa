/** The Sunday-to-Saturday week containing `date`. */
export function weekOf(date: Date) {
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(date);
    day.setDate(date.getDate() - date.getDay() + i);
    return day;
  });
}

/** YYYY-MM-DD in the device's own time zone. */
export const toDateParam = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export function timeAgo(iso: string) {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return 'now';
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h`;
  return `${Math.floor(minutes / 1440)}d`;
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const month = (date: Date) => date.toLocaleDateString('en-US', { month: 'short' });

export const formatRange = (from: Date, to: Date) =>
  `${month(from)} ${from.getDate()} – ${month(from) === month(to) ? '' : `${month(to)} `}${to.getDate()}`;
