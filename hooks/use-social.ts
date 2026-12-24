import { getPantries, setInPantry } from '@/api/pantries/pantry-api';
import { setLiked } from '@/api/recipes/recipe-api';
import { setFollowing } from '@/api/users/profile-api';
import { useOptimisticToggle } from '@/hooks/use-optimistic-toggle';
import type { ApiResult } from '@/types/api-types';
import type { RecipeSummary } from '@/types/recipe-types';
import type { UserSummary } from '@/types/profile-types';

/** Saving goes to the preselected pantry; unsaving clears it from all of them. */
async function setSaved(recipeId: string, on: boolean): Promise<ApiResult<null>> {
  const pantries = await getPantries();
  if (!pantries.success) return pantries;
  const targets = on
    ? [pantries.data.find((p) => p.preselected) ?? pantries.data[0]]
    : pantries.data;
  const results = await Promise.all(targets.map((p) => setInPantry(p.id, recipeId, on)));
  return results.find((r) => !r.success) ?? { success: true, data: null };
}

export const useLike = (recipe: RecipeSummary) =>
  useOptimisticToggle(!!recipe.liked_by_me, (on) => setLiked(recipe.id, on));

export const useSave = (recipe: RecipeSummary) =>
  useOptimisticToggle(!!recipe.saved_by_me, (on) => setSaved(recipe.id, on), ['pantries']);

export const useFollow = (user: UserSummary) =>
  useOptimisticToggle(!!user.followed_by_me, (on) => setFollowing(user.id, on), ['profile']);
