import { Text } from '@/components/ui/text';
import type { EmptyStateProps } from '@/types/layout-types';

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <Text variant="muted" className="py-10 text-center">
      {message}
    </Text>
  );
}
