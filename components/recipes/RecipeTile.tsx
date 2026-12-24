import type { RecipeTileProps } from '@/types/recipe-types';
import { FoodImage } from '@/components/layout/FoodImage';
import { RatingBadge } from '@/components/layout/RatingBadge';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { Pressable, View } from 'react-native';

/** Two-column grid tile used on the profile. */
export function RecipeTile({ title, rating, caption, image, onPress }: RecipeTileProps) {
  return (
    <Pressable role="button" onPress={onPress} className="flex-1 active:opacity-80">
      <View className="mb-3">
        <FoodImage alt={title} source={image} className="aspect-square w-full rounded-2xl" />
        {rating === undefined ? null : (
          <RatingBadge variant="light" rating={rating} className="absolute right-2 top-2" />
        )}
      </View>
      <Text className="mb-1 font-serif-bold text-lg leading-6" numberOfLines={1}>
        {title}
      </Text>
      <View className="flex-row items-center gap-1">
        <Symbol name="restaurant" size={14} className="text-muted-foreground" />
        <Text className="font-sans-medium text-[11px] text-muted-foreground">{caption}</Text>
      </View>
    </Pressable>
  );
}
