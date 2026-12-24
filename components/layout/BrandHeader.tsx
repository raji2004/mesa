import type { BrandHeaderProps } from '@/types/layout-types';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { View } from 'react-native';

/** The only brand lockup in the app. Icon and height differ per screen, as in the design. */
export function BrandHeader({
  icon = 'restaurant_menu',
  className,
  titleClassName,
  iconClassName,
  right,
}: BrandHeaderProps) {
  return (
    <View className={cn('h-16 flex-row items-center justify-between px-6', className)}>
      <View className="flex-row items-center gap-3">
        {icon ? <Symbol name={icon} className={cn('text-primary', iconClassName)} /> : null}
        <Text className={cn('font-serif-bold-italic text-2xl text-primary', titleClassName)}>
          Mesa
        </Text>
      </View>
      <View className="flex-row items-center gap-1">{right}</View>
    </View>
  );
}
