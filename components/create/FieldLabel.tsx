import { Text } from '@/components/ui/text';
import type { FieldLabelProps } from '@/types/create-types';

export function FieldLabel({ children }: FieldLabelProps) {
  return <Text className="font-serif-bold text-xl">{children}</Text>;
}
