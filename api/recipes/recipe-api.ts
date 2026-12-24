import { request } from '@/lib/api/client';
import type { Page } from '@/types/api-types';
import type {
  Comment,
  RecipeDetail,
  RecipeInput,
  RecipeSummary,
  SearchResult,
  TagContext,
} from '@/types/recipe-types';

export function getFeed(cursor?: string) {
  return request<Page<RecipeSummary>>('/feed', { query: { cursor, limit: 20 } });
}

export function search(q: string, cursor?: string) {
  return request<SearchResult>('/search', { query: { q, cursor, limit: 20 } });
}

export function getRecipe(id: string) {
  return request<RecipeDetail>(`/recipes/${id}`);
}

export function createRecipe(body: RecipeInput) {
  return request<RecipeDetail>('/recipes', { method: 'POST', body });
}

export function suggestTags(body: TagContext) {
  return request<{ tags: string[] }>('/recipes/suggest-tags', { method: 'POST', body });
}

export function setLiked(id: string, on: boolean) {
  return request<null>(`/recipes/${id}/like`, { method: on ? 'PUT' : 'DELETE' });
}

export function getComments(id: string, cursor?: string) {
  return request<Page<Comment>>(`/recipes/${id}/comments`, { query: { cursor, limit: 20 } });
}

export function addComment(id: string, body: string) {
  return request<Comment>(`/recipes/${id}/comments`, { method: 'POST', body: { body } });
}
