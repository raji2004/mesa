import type { DayPickerProps } from '@/types/planner-types';
import { Text } from '@/components/ui/text';
import { SHADOWS } from '@/lib/shadows';
import { cn } from '@/lib/utils';
import * as React from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';

export function DayPicker({ days, value, onChange }: DayPickerProps) {
  const scroll = React.useRef<React.ComponentRef<typeof ScrollView>>(null);
  const { width } = useWindowDimensions();

  return (
    <ScrollView
      ref={scroll}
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
            // The selected card is wider, so this runs whenever the selection moves.
            onLayout={({ nativeEvent: { layout } }) => {
              if (on) scroll.current?.scrollTo({ x: layout.x - (width - layout.width) / 2 });
            }}
            style={on && SHADOWS.lg}
            className={cn(
              'items-center rounded-[24px]',
              on
                ? 'w-[84px] border-4 border-primary-fixed/30 bg-primary py-5'
                : 'w-[72px] border border-outline-variant/10 bg-surface-container-lowest py-5'
            )}>
            <Text
              variant="eyebrow"
              className={cn(
                'mb-2 tracking-normal',
                on ? 'text-primary-foreground/80' : 'text-outline/60'
              )}>
              {day.toLocaleDateString('en-US', { weekday: 'short' })}
            </Text>
            <Text
              className={cn(
                'font-serif-bold',
                on ? 'text-2xl text-primary-foreground' : 'text-lg'
              )}>
              {day.getDate()}
            </Text>
            {on ? <View className="mt-2 size-1.5 rounded-full bg-secondary-container" /> : null}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
