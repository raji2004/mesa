import { FoodImage } from '@/components/layout/FoodImage';
import { IconButton } from '@/components/layout/IconButton';
import { RatingBadge } from '@/components/layout/RatingBadge';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { coverUrl } from '@/lib/images';
import type { MealSlotProps } from '@/types/planner-types';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

export function MealSlot({ label, entries, onAdd, onRemove }: MealSlotProps) {
  // Snacks can hold several recipes; the other slots hold one.
  const open = label === 'Snack' || !entries.length;

  return (
    <View className="gap-5">
      <Text className="px-2 font-serif-italic text-2xl">{label}</Text>

      {entries.map((entry) => (
        <Pressable
          key={entry.id}
          role="button"
          onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: entry.recipe.id } })}
          className="aspect-[16/9] justify-end overflow-hidden rounded-3xl">
          <FoodImage
            alt={entry.recipe.title}
            source={coverUrl(entry.recipe.cover)}
            className="absolute inset-0"
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.8)']}
            style={StyleSheet.absoluteFill}
          />
          <IconButton
            name="close"
            label={`Remove ${entry.recipe.title}`}
            className="absolute right-3 top-3 bg-black/50"
            iconClassName="text-white"
            onPress={() => onRemove(entry)}
          />
          <View className="flex-row items-end justify-between gap-3 p-6">
            <View className="flex-1">
              <Text variant="eyebrow" className="mb-1 text-white/70">
                {entry.recipe.author.display_name}
              </Text>
              <Text className="font-serif-bold text-2xl text-white">{entry.recipe.title}</Text>
            </View>
            {entry.recipe.review_count ? (
              <RatingBadge rating={Number(entry.recipe.mesa_score)} />
            ) : null}
          </View>
        </Pressable>
      ))}

      {open ? (
        <Pressable
          role="button"
          onPress={onAdd}
          className="aspect-[16/9] w-full items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-outline-variant/40 bg-surface-container-lowest/50 active:bg-surface-container-low">
          <View className="size-14 items-center justify-center rounded-full border border-outline-variant/10 bg-card shadow-sm shadow-black/10">
            <Symbol name="add_circle" size={30} className="text-outline/40" />
          </View>
          <Text variant="eyebrowLg" className="font-sans-semibold tracking-wide text-outline/40">
            Add {label}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
