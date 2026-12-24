import { BottomNav } from '@/components/layout/BottomNav';
import { EmptyState } from '@/components/layout/EmptyState';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { QueryState } from '@/components/layout/QueryState';
import { TopBar } from '@/components/layout/TopBar';
import { AddItemField } from '@/components/market/AddItemField';
import { ChecklistItem } from '@/components/market/ChecklistItem';
import { MarketBanner } from '@/components/market/MarketBanner';
import { SuggestionChips } from '@/components/market/SuggestionChips';
import { Text } from '@/components/ui/text';
import { useCheckItem, useMarketList, useRemoveItem } from '@/hooks/use-market';
import { plural } from '@/lib/plural';
import { router } from 'expo-router';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MarketList() {
  const { data, error, isPending } = useMarketList();
  const { items = [], suggestions = [] } = data ?? {};
  const check = useCheckItem();
  const remove = useRemoveItem();
  const listError = error ?? check.error ?? remove.error;

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <TopBar title="Market List" variant="centered" />
      <KeyboardAvoider>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="gap-3 px-6 pb-8 pt-6"
          ListHeaderComponent={
            <View className="mb-3 gap-10">
              <SuggestionChips suggestions={suggestions} />
              <View className="gap-6">
                <View className="flex-row items-center justify-between">
                  <Text className="font-serif-bold text-xl">Your List</Text>
                  <View className="rounded-full bg-surface-container-high px-3 py-1">
                    <Text className="font-sans-medium text-xs text-outline">
                      {plural(items.length, 'item')}
                    </Text>
                  </View>
                </View>
                <AddItemField />
                {listError ? <EmptyState message={listError} /> : null}
              </View>
            </View>
          }
          renderItem={({ item }) => (
            <ChecklistItem
              label={item.item_name}
              checked={item.is_checked}
              onToggle={() => check.submit(item)}
              onRemove={() => remove.submit(item.id)}
            />
          )}
          ListEmptyComponent={
            listError ? undefined : <QueryState isPending={isPending} empty="Your list is empty." />
          }
          ListFooterComponent={
            <View className="mt-7">
              <MarketBanner />
            </View>
          }
        />
      </KeyboardAvoider>
      <BottomNav variant="market" active="plan" onSelect={(tab) => router.dismissTo(`/${tab}`)} />
    </SafeAreaView>
  );
}
