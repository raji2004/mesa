import type { Option } from '@/types/options';

export const difficultyOptions = [
  { label: 'Easy', value: 'Easy' },
  { label: 'Intermediate', value: 'Intermediate' },
  { label: 'Advanced', value: 'Advanced' },
] as const satisfies readonly Option[];

export const categoryOptions = [
  { label: 'Sweet & Savoury', value: 'Sweet & Savoury' },
  { label: 'Hot and Spicy', value: 'Hot and Spicy' },
  { label: 'Local Dishes', value: 'Local Dishes' },
  { label: 'Breakfast', value: 'Breakfast' },
  { label: 'Lunch', value: 'Lunch' },
  { label: 'Dessert', value: 'Dessert' },
  { label: 'Dinner', value: 'Dinner' },
  { label: 'Salad', value: 'Salad' },
] as const satisfies readonly Option[];

export const dietaryOptions = [
  { label: 'High Protein', value: 'High Protein' },
  { label: 'Low Carb', value: 'Low Carb' },
  { label: 'Gluten-Free', value: 'Gluten-Free' },
  { label: 'Vegan', value: 'Vegan' },
  { label: 'Keto', value: 'Keto' },
  { label: 'Low Sodium', value: 'Low Sodium' },
] as const satisfies readonly Option[];
