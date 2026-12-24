import { request } from '@/lib/api/client';
import type { MealName, PlanEntry, PlanWeek } from '@/types/planner-types';

export function getWeek(week: string) {
  return request<PlanWeek>('/plan', { query: { week } });
}

export function setMeal(day: string, meal: MealName, recipeId: string) {
  return request<PlanEntry>(`/plan/${day}/${meal}`, {
    method: 'PUT',
    body: { recipe_id: recipeId },
  });
}

export function addSnack(day: string, recipeId: string) {
  return request<PlanEntry>(`/plan/${day}/snacks`, {
    method: 'POST',
    body: { recipe_id: recipeId },
  });
}

export function clearMeal(day: string, meal: MealName) {
  return request<null>(`/plan/${day}/${meal}`, { method: 'DELETE' });
}

export function removeEntry(entryId: string) {
  return request<null>(`/plan/entries/${entryId}`, { method: 'DELETE' });
}
