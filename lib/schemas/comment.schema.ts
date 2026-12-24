import { z } from 'zod';

export const commentSchema = z.object({ text: z.string().trim().min(1, 'Write a comment first') });
