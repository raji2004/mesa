import {
  addComment,
  createRecipe,
  getComments,
  getFeed,
  getRecipe,
  search,
  suggestTags,
} from '@/api/recipes/recipe-api';
import { useApiList, useApiMutation, useApiQuery } from '@/hooks/use-api';

export const useFeed = () => useApiList(['recipes', 'feed'], getFeed);

export function useSearch(q: string) {
  const list = useApiList(
    ['recipes', 'search', q],
    async (cursor) => {
      const result = await search(q, cursor);
      if (!result.success) return result;
      const { recipes = [], chefs = [], next_cursor } = result.data;
      const items = [{ recipes, chefs }];
      return { success: true, data: { items, next_cursor } };
    },
    !!q
  );
  return {
    ...list,
    recipes: list.items.flatMap((page) => page.recipes),
    chefs: list.items[0]?.chefs ?? [],
  };
}

export const useRecipe = (id: string) =>
  useApiQuery(['recipes', 'detail', id], () => getRecipe(id));

export const useComments = (id: string) =>
  useApiList(['comments', id], (cursor) => getComments(id, cursor));

export const useAddComment = (id: string, onDone: () => void) =>
  useApiMutation((text: string) => addComment(id, text), { invalidates: ['comments', id], onDone });

export const useCreateRecipe = (onDone: () => void) =>
  useApiMutation(createRecipe, { invalidates: ['recipes'], onDone });

export const useSuggestTags = () => useApiMutation(suggestTags);
