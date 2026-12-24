import { addSnack, clearMeal, getWeek, removeEntry, setMeal } from '@/api/planner/plan-api';
import { useApiMutation, useApiQuery } from '@/hooks/use-api';
import type { PlanEntry, PlanSlot } from '@/types/planner-types';

const invalidates = ['plan'];

/** `date` is YYYY-MM-DD; the backend returns the week containing it. */
export const usePlanWeek = (date: string) => useApiQuery(['plan', date], () => getWeek(date));

export const useAddMeal = (onDone: () => void) =>
  useApiMutation(
    ({ date, slot, recipeId }: { date: string; slot: PlanSlot; recipeId: string }) =>
      slot === 'Snack' ? addSnack(date, recipeId) : setMeal(date, slot, recipeId),
    { invalidates, onDone }
  );

export const useRemoveMeal = () =>
  useApiMutation(
    ({ date, slot, entry }: { date: string; slot: PlanSlot; entry: PlanEntry }) =>
      slot === 'Snack' ? removeEntry(entry.id) : clearMeal(date, slot),
    { invalidates }
  );
