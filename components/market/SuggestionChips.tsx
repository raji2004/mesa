import { FieldError } from '@/components/layout/FieldError';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useAcceptSuggestion } from '@/hooks/use-market';
import type { SuggestionChipsProps } from '@/types/market-types';
import { Pressable, ScrollView, View } from 'react-native';

export function SuggestionChips({ suggestions }: SuggestionChipsProps) {
  const accept = useAcceptSuggestion();
  if (!suggestions.length) return null;

  return (
    <View className="gap-4">
      <View className="flex-row items-center justify-between">
        <Text className="font-serif-bold text-xl">Suggested for You</Text>
        <Text variant="eyebrow" className="text-brown">
          From Meal Plan
        </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="-mx-6"
        contentContainerClassName="gap-3 px-6">
        {suggestions.map((item) => (
          <Pressable
            key={item.id}
            role="button"
            aria-label={`Add ${item.item_name}`}
            onPress={() => accept.submit(item.id)}
            className="flex-row items-center gap-2 rounded-full bg-surface-container-high px-5 py-3 active:scale-95">
            <Symbol name="add" size={14} className="text-primary" />
            <Text className="font-sans-medium text-sm">{item.item_name}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <FieldError message={accept.error} />
    </View>
  );
}
