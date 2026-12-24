import type { Ingredient } from '@/types/recipe-types';

export const describeIngredient = ({ qty, unit, name }: Ingredient) =>
  [qty, unit, name].filter(Boolean).join(' ');
