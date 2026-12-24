import type { ChecklistItemProps } from '@/types/market-types';
import { IconButton } from '@/components/layout/IconButton';
import { Checkbox } from '@/components/ui/checkbox';
import { Text } from '@/components/ui/text';
import { SHADOWS } from '@/lib/shadows';
import { cn } from '@/lib/utils';
import { Pressable, View } from 'react-native';

export function ChecklistItem({ label, checked, onToggle, onRemove }: ChecklistItemProps) {
  return (
    <View
      style={!checked && SHADOWS.sm}
      className={cn(
        'flex-row items-center rounded-2xl border py-2 pl-5 pr-2',
        checked
          ? 'border-transparent bg-surface-container-low/40'
          : 'border-surface-container bg-surface-container-lowest'
      )}>
      <Checkbox checked={checked} onCheckedChange={onToggle} aria-label={label} />
      <Pressable onPress={onToggle} className="flex-1 px-4 py-3">
        <Text
          className={cn(
            'leading-5',
            checked ? 'font-sans-medium text-outline/60 line-through' : 'font-sans-semibold'
          )}>
          {label}
        </Text>
      </Pressable>
      <IconButton
        name="delete"
        label={`Delete ${label}`}
        size={20}
        iconClassName="text-outline/40"
        onPress={onRemove}
      />
    </View>
  );
}
