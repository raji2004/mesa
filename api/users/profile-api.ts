import { request } from '@/lib/api/client';
import type { Page } from '@/types/api-types';
import type { Me, ProfileUpdate, Remake } from '@/types/profile-types';
import type { RecipeSummary } from '@/types/recipe-types';

export function getMe() {
  return request<Me>('/me');
}

export function updateMe(body: ProfileUpdate) {
  return request<Me>('/me', { method: 'PATCH', body });
}

export function setInterests(interests: string[]) {
  return request<Me>('/me/interests', { method: 'PUT', body: { interests } });
}

export function getUserRecipes(id: string, cursor?: string) {
  return request<Page<RecipeSummary>>(`/users/${id}/recipes`, { query: { cursor, limit: 20 } });
}

export function getUserRemakes(id: string, cursor?: string) {
  return request<Page<Remake>>(`/users/${id}/remakes`, { query: { cursor, limit: 20 } });
}

export function setFollowing(id: string, on: boolean) {
  return request<null>(`/users/${id}/follow`, { method: on ? 'PUT' : 'DELETE' });
}
