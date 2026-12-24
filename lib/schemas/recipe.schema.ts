import { z } from 'zod';

export const MAX_PHOTOS = 10;

export const recipeSchema = z.object({
  title: z.string().trim().min(1, 'Add a recipe title'),
  category: z.string().min(1, 'Pick a category'),
  nationality: z.string(),
  difficulty: z.enum(['Easy', 'Intermediate', 'Advanced']),
  servings: z.number().int().min(1),
  prepMinutes: z.string().regex(/^\d+$/, 'Add the prep time in minutes'),
  photos: z
    .array(z.object({ type: z.enum(['image', 'video']), url: z.string() }))
    .min(1, 'Add at least one photo'),
  ingredients: z
    .array(z.object({ name: z.string(), qty: z.string().optional(), unit: z.string().optional() }))
    .min(1, 'Add at least one ingredient'),
  nutrition: z.string(),
  dietary: z.array(z.string()),
  tags: z.array(z.string()).min(5, 'Add at least 5 tags'),
  steps: z
    .array(z.object({ text: z.string(), minutes: z.string(), ingredients: z.array(z.string()) }))
    .refine((steps) => steps.some((step) => step.text.trim()), 'Write at least one step'),
});

export type RecipeValues = z.infer<typeof recipeSchema>;
