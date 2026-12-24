import { request } from '@/lib/api/client';
import type { Pantry } from '@/types/profile-types';

export function getPantries() {
  return request<Pantry[]>('/pantries');
}

export function setInPantry(pantryId: string, recipeId: string, on: boolean) {
  return request<null>(`/pantries/${pantryId}/recipes/${recipeId}`, {
    method: on ? 'PUT' : 'DELETE',
  });
}
