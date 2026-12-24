import { usePantries, useUserRecipes, useUserRemakes } from '@/hooks/use-profile';
import { coverUrl } from '@/lib/images';
import type { ProfileTab } from '@/types/profile-types';
import type { RecipeTileProps } from '@/types/recipe-types';
import { router } from 'expo-router';

const openRecipe = (id: string) => () => router.push({ pathname: '/recipe/[id]', params: { id } });

/** The three profile tabs, each reduced to what a grid tile shows. */
export function useProfileTiles(userId: string, tab: ProfileTab) {
  const recipes = useUserRecipes(userId);
  const remakes = useUserRemakes(userId);
  const pantries = usePantries();

  const byTab: Record<ProfileTab, (RecipeTileProps & { id: string })[]> = {
    recipes: recipes.items.map((r) => ({
      id: r.id,
      title: r.title,
      image: coverUrl(r.cover, 400),
      rating: r.review_count ? Number(r.mesa_score) : undefined,
      caption: `${r.like_count} likes`,
      onPress: openRecipe(r.id),
    })),
    remakes: remakes.items.map((r) => ({
      id: r.id,
      title: r.recipe.title,
      image: coverUrl(r.media_gallery[0] ?? r.recipe.cover, 400),
      rating: Number(r.rating),
      caption: 'Your remake',
      onPress: openRecipe(r.recipe.id),
    })),
    pantry: (pantries.data ?? []).map((p) => ({
      id: p.id,
      title: p.name,
      image: p.cover_url ?? undefined,
      caption: `${p.recipe_count} recipes`,
    })),
  };
  const source = { recipes, remakes, pantry: pantries }[tab];

  return {
    tiles: byTab[tab],
    error: source.error,
    isPending: source.isPending,
    loadMore: tab === 'pantry' ? undefined : { recipes, remakes }[tab].loadMore,
  };
}
