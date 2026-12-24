import type { RatingBadgeProps } from '@/types/layout-types';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { View } from 'react-native';

/** One rating scale everywhere: 0 to 5. `light` is the white chip on profile tiles. */
export function RatingBadge({ rating, variant = 'highlight', className }: RatingBadgeProps) {
  const value = Math.min(5, Math.max(0, rating)).toFixed(1);
  const light = variant === 'light';
  return (
    <View
      aria-label={`Rated ${value} out of 5`}
      className={cn(
        'flex-row items-center gap-1 rounded-full shadow-md shadow-black/20',
        light ? 'bg-white/90 px-2 py-0.5' : 'bg-secondary-container/90 px-3 py-1.5',
        className
      )}>
      <Symbol
        name="star"
        fill
        size={light ? 12 : 14}
        className={light ? 'text-brown' : 'text-on-secondary-container'}
      />
      <Text
        className={cn(
          'font-sans-bold',
          light ? 'text-[10px] text-stone-900' : 'text-xs text-on-secondary-container'
        )}>
        {value}
      </Text>
    </View>
  );
}
