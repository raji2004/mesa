import type { RecipeSummary } from '@/types/recipe-types';

export type MealName = 'Breakfast' | 'Lunch' | 'Dinner';

export type PlanSlot = MealName | 'Snack';

export type PlanEntry = { id: string; recipe: RecipeSummary };

export type PlanDay = {
  date: string;
  breakfast?: PlanEntry | null;
  lunch?: PlanEntry | null;
  dinner?: PlanEntry | null;
  snacks?: PlanEntry[];
};

export type PlanWeek = { week_start: string; days: PlanDay[] };

export type DayPickerProps = {
  days: Date[];
  value: number;
  onChange: (index: number) => void;
};

export type MealSlotProps = {
  label: PlanSlot;
  entries: PlanEntry[];
  onAdd: () => void;
  onRemove: (entry: PlanEntry) => void;
};
