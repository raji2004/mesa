import { z } from 'zod';

export const marketItemSchema = z.object({ label: z.string().trim().min(1, 'Type an item first') });
