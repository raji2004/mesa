import { z } from 'zod';

export const BIO_LIMIT = 160;

export const profileSetupSchema = z.object({
  name: z.string().trim().min(1, 'Enter a display name'),
  bio: z.string().max(BIO_LIMIT, `Keep your bio under ${BIO_LIMIT} characters`),
  interests: z.array(z.string()),
  avatarUrl: z.string().optional(),
});

export type ProfileSetupValues = z.infer<typeof profileSetupSchema>;
