import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { QuickTagProps } from '@/types/create-types';
import { Pressable } from 'react-native';

export function QuickTag({ label, on, onPress }: QuickTagProps) {
  return (
    <Pressable
      role="button"
      aria-selected={on}
      onPress={onPress}
      className={cn(
        'rounded-full px-4 py-2.5',
        on ? 'bg-primary-container' : 'bg-surface-container-high'
      )}>
      <Text className={cn('font-sans-medium text-sm', on && 'text-on-primary-container')}>
        {label}
      </Text>
    </Pressable>
  );
}
