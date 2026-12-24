import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import type { ActiveTagsProps } from '@/types/create-types';
import { Pressable, View } from 'react-native';

export function ActiveTags({ title, tags, icon, summary, onRemove }: ActiveTagsProps) {
  return (
    <View className="rounded-xl bg-surface-container-lowest p-8 shadow-xl shadow-emerald-900/10">
      <View className="mb-6 flex-row items-end justify-between">
        <Text className="font-serif-bold text-lg">{title}</Text>
        <View className="flex-row items-center gap-2">
          <Symbol name={icon} size={18} className="text-primary-container" />
          <Text className="font-sans-bold text-sm text-primary-container">{summary}</Text>
        </View>
      </View>
      <View className="flex-row flex-wrap gap-2">
        {tags.map((tag) => (
          <Pressable
            key={tag}
            role="button"
            aria-label={`Remove ${tag}`}
            hitSlop={8}
            onPress={() => onRemove(tag)}
            className="flex-row items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5">
            <Text className="text-xs text-primary">#{tag.replace(/ /g, '')}</Text>
            <Symbol name="close" size={12} className="text-primary" />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
