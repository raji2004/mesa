import { FoodImage } from '@/components/layout/FoodImage';
import { IconButton } from '@/components/layout/IconButton';
import { Text } from '@/components/ui/text';
import { timeAgo } from '@/lib/dates';
import type { DraftRowProps } from '@/types/draft-types';
import { Pressable, View } from 'react-native';

export function DraftRow({ draft, onOpen, onDelete }: DraftRowProps) {
  return (
    <View className="flex-row items-center gap-2 rounded-lg bg-surface-container-lowest p-3">
      <Pressable role="button" onPress={onOpen} className="flex-1 flex-row items-center gap-4">
        <FoodImage
          alt={draft.title}
          source={draft.cover_url ?? undefined}
          className="size-16 rounded-md bg-surface-container-high"
        />
        <View className="flex-1 gap-1">
          <Text className="font-serif-bold text-lg" numberOfLines={1}>
            {draft.title}
          </Text>
          <Text variant="caption">
            {draft.completion_pct}% complete · {timeAgo(draft.updated_at)}
          </Text>
        </View>
      </Pressable>
      <IconButton
        name="delete"
        label={`Delete ${draft.title}`}
        iconClassName="text-outline"
        onPress={onDelete}
      />
    </View>
  );
}
