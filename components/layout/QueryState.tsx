import { EmptyState } from '@/components/layout/EmptyState';
import type { QueryStateProps } from '@/types/layout-types';

/** What to show in place of server data: the backend's error, loading, or nothing to list. */
export function QueryState({ error, isPending, empty }: QueryStateProps) {
  const message = error ?? (isPending ? 'Loading…' : empty);
  return message ? <EmptyState message={message} /> : null;
}
