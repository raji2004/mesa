import { BrandHeader } from '@/components/layout/BrandHeader';
import { IconButton } from '@/components/layout/IconButton';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { QueryState } from '@/components/layout/QueryState';
import { useFeed } from '@/hooks/use-recipes';
import { formatDate } from '@/lib/dates';
import { router } from 'expo-router';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Explore() {
  const { items, error, isPending, loadMore, refresh, isRefreshing } = useFeed();

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <BrandHeader
        className="h-20 border-b border-outline-variant/20"
        right={
          <>
            <IconButton name="search" label="Search" onPress={() => router.push('/search')} />
            <IconButton
              name="shopping_cart"
              label="Shopping list"
              onPress={() => router.push('/market-list')}
            />
          </>
        }
      />
      <FlatList
        data={items}
        onEndReached={loadMore}
        onRefresh={refresh}
        refreshing={isRefreshing}
        ListEmptyComponent={
          <QueryState error={error} isPending={isPending} empty="No recipes yet." />
        }
        keyExtractor={(r) => r.id}
        contentContainerClassName="gap-6 pb-24"
        renderItem={({ item }) => <RecipeCard recipe={item} />}
        ListHeaderComponent={
          <View className="flex-row items-end justify-between px-4 pt-4">
            <Text className="font-serif-bold text-3xl text-primary">Today&apos;s Palette</Text>
            <Text className="font-sans-bold text-[10px] uppercase tracking-[2px] text-outline">
              {formatDate(new Date())}
            </Text>
          </View>
        }
      />
      <Button
        aria-label="Cook something"
        onPress={() => router.push('/create')}
        size="icon"
        className="absolute bottom-6 right-6 size-14 shadow-2xl shadow-black/40 active:scale-95">
        <Symbol name="restaurant" />
      </Button>
    </SafeAreaView>
  );
}
