import type { FoodImageProps } from '@/types/layout-types';
import { Symbol } from '@/components/ui/symbol';
import { cn } from '@/lib/utils';
import { Image } from 'expo-image';
import { View } from 'react-native';

export function FoodImage({ source, alt, className }: FoodImageProps) {
  return (
    <View
      className={cn(
        'items-center justify-center overflow-hidden bg-surface-container-highest',
        className
      )}>
      {source ? (
        <Image
          source={source}
          accessibilityLabel={alt}
          contentFit="cover"
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <Symbol name="restaurant" size={40} className="text-outline/40" />
      )}
    </View>
  );
}
