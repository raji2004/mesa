import { FieldError } from '@/components/layout/FieldError';
import { QueryState } from '@/components/layout/QueryState';
import { TopBar } from '@/components/layout/TopBar';
import { ChefRow } from '@/components/recipes/ChefRow';
import { RecipeTile } from '@/components/recipes/RecipeTile';
import { SearchBar } from '@/components/ui/search-bar';
import { useAddMeal } from '@/hooks/use-planner';
import { useFeed, useSearch } from '@/hooks/use-recipes';
import { coverUrl } from '@/lib/images';
import { searchParams } from '@/lib/search-params';
import type { PlanSlot } from '@/types/planner-types';
import { router, useLocalSearchParams } from 'expo-router';
import { useQueryState } from 'nuqs';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Draft layout: the design has no search screen. Also picks a recipe for a plan slot. */
export default function Search() {
  const { date, slot } = useLocalSearchParams<{ date?: string; slot?: PlanSlot }>();
  const [query, setQuery] = useQueryState('q', searchParams.q);
  const q = query.trim();
  const feed = useFeed();
  const found = useSearch(q);
  const { error, isPending, loadMore } = q ? found : feed;
  const addMeal = useAddMeal(() => router.back());

  const open = (id: string) => {
    if (date && slot) addMeal.submit({ date, slot, recipeId: id });
    else router.push({ pathname: '/recipe/[id]', params: { id } });
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <TopBar title={slot ? `Add ${slot}` : 'Search'} />
      <View className="gap-2 px-5 pb-3">
        <SearchBar
          placeholder="Recipes, chefs, ingredients..."
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
        <FieldError message={addMeal.error} />
      </View>
      <FlatList
        data={q ? found.recipes : feed.items}
        numColumns={2}
        keyExtractor={(r) => r.id}
        onEndReached={loadMore}
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-4 px-4 pb-8"
        columnWrapperClassName="gap-3"
        ListHeaderComponent={
          q && !slot && found.chefs.length ? (
            <View className="gap-3 px-1">
              {found.chefs.map((chef) => (
                <ChefRow key={chef.id} chef={chef} />
              ))}
            </View>
          ) : undefined
        }
        renderItem={({ item }) => (
          <View className="w-[48.5%]">
            <RecipeTile
              title={item.title}
              rating={item.review_count ? Number(item.mesa_score) : undefined}
              image={coverUrl(item.cover, 400)}
              caption={item.author.display_name}
              onPress={() => open(item.id)}
            />
          </View>
        )}
        ListEmptyComponent={
          <QueryState error={error} isPending={isPending} empty="No recipes found." />
        }
      />
    </SafeAreaView>
  );
}
