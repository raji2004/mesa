import type { DayPickerProps } from '@/types/planner-types';
import { Text } from '@/components/ui/text';
import { SHADOWS } from '@/lib/shadows';
import { cn } from '@/lib/utils';
import { Pressable, ScrollView, View } from 'react-native';

export function DayPicker({ days, value, onChange }: DayPickerProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="items-center gap-3 px-5 py-4">
      {days.map((day, i) => {
        const on = i === value;
        return (
          <Pressable
            key={day.toISOString()}
            role="button"
            aria-selected={on}
            aria-label={day.toDateString()}
            onPress={() => onChange(i)}
            style={on && SHADOWS.lg}
            className={cn(
              'items-center rounded-[24px]',
              on
                ? 'w-[84px] border-4 border-primary-fixed/30 bg-primary py-5'
                : 'w-[72px] border border-outline-variant/10 bg-surface-container-lowest py-5'
            )}>
            <Text
              className={cn(
                'mb-2 font-sans-bold text-[10px] uppercase',
                on ? 'text-white/80' : 'text-outline/60'
              )}>
              {day.toLocaleDateString('en-US', { weekday: 'short' })}
            </Text>
            <Text className={cn('font-serif-bold', on ? 'text-2xl text-white' : 'text-lg')}>
              {day.getDate()}
            </Text>
            {on ? <View className="mt-2 size-1.5 rounded-full bg-secondary-container" /> : null}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
