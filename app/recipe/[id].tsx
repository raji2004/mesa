import { QueryState } from '@/components/layout/QueryState';
import { FoodImage } from '@/components/layout/FoodImage';
import { RatingBadge } from '@/components/layout/RatingBadge';
import { TopBar } from '@/components/layout/TopBar';
import { RecipeMethod } from '@/components/recipes/RecipeMethod';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { coverUrl } from '@/lib/images';
import { useRecipe } from '@/hooks/use-recipes';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Share, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Draft layout: the design has no recipe detail screen. */
export default function RecipeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: recipe, error, isPending } = useRecipe(id);
  const name = recipe?.title ?? 'Recipe';

  return (
    <SafeAreaView className="flex-1 bg-background">
      <TopBar title={name} />
      {!recipe ? <QueryState error={error} isPending={isPending} /> : null}
      {recipe ? (
        <ScrollView contentContainerClassName="gap-6 pb-8">
          <View>
            <FoodImage
              alt={name}
              source={coverUrl(recipe.media_gallery[0] ?? recipe.cover, 1200)}
              className="aspect-square w-full"
            />
            {recipe.review_count ? (
              <RatingBadge rating={Number(recipe.mesa_score)} className="absolute right-4 top-4" />
            ) : null}
          </View>
          <View className="gap-6 px-5">
            <View className="gap-1">
              <Text variant="headline">{name}</Text>
              <Text variant="muted">
                {recipe.author.display_name} • {recipe.author.rank}
              </Text>
            </View>
            <RecipeMethod recipe={recipe} />
            <Button size="lg" onPress={() => router.push('/plan')}>
              <Symbol name="calendar_add_on" size={18} />
              <Text>Open Meal Plan</Text>
            </Button>
            <Button variant="outline" onPress={() => Share.share({ message: recipe.share_url })}>
              <Text>Share</Text>
            </Button>
          </View>
        </ScrollView>
      ) : null}
    </SafeAreaView>
  );
}
