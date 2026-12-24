import type { Option } from '@/types/options';

export const interestOptions = [
  { label: 'Artisan Baking', value: 'Artisan Baking' },
  { label: 'Wine Pairing', value: 'Wine Pairing' },
  { label: 'Farm-to-Table', value: 'Farm-to-Table' },
  { label: 'Molecular Gastronomy', value: 'Molecular Gastronomy' },
] as const satisfies readonly Option[];

export const profileTabOptions = [
  { label: 'Recipes', value: 'recipes' },
  { label: 'Remakes', value: 'remakes' },
  { label: 'Pantry', value: 'pantry' },
] as const satisfies readonly Option[];
