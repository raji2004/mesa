import { z } from 'zod';

export const ingredientSchema = z.object({
  name: z.string().trim().min(1, 'Type an ingredient first'),
  qty: z.string().trim(),
  unit: z.string().trim(),
});
