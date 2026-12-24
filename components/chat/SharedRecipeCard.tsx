import type { SharedRecipeCardProps } from '@/types/chat-types';
import { FoodImage } from '@/components/layout/FoodImage';
import { RatingBadge } from '@/components/layout/RatingBadge';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

/** Recipe attached to a chat message. */
export function SharedRecipeCard({ title, author, rating, image, onView }: SharedRecipeCardProps) {
  return (
    <View className="flex-1 overflow-hidden rounded-xl border border-outline-variant/10 bg-surface-container-low shadow-xl shadow-black/10">
      <View>
        <FoodImage alt={title} source={image} className="h-48 w-full" />
        <RatingBadge rating={rating} className="absolute right-4 top-4" />
      </View>
      <View className="p-5">
        <Text className="mb-1 font-serif-bold text-xl text-primary">{title}</Text>
        <Text className="mb-4 text-xs tracking-wide text-stone-500">
          MESA EXCLUSIVE • BY {author.toUpperCase()}
        </Text>
        <View className="flex-row items-center justify-between">
          <View className="size-7 items-center justify-center rounded-full border-2 border-surface-container-low bg-primary-fixed">
            <Text className="font-sans-bold text-[10px]">12k</Text>
          </View>
          <Button onPress={onView} className="h-auto px-4 py-2.5 shadow-none active:scale-95">
            <Text variant="eyebrowLg" className="text-xs">
              View Recipe
            </Text>
            <Symbol name="arrow_forward" size={14} />
          </Button>
        </View>
      </View>
    </View>
  );
}
