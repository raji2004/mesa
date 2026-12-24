import { z } from 'zod';

const email = z.email('Enter a valid email address');
const password = z.string().min(1, 'Enter your password');

const newPassword = z.string().min(8, 'Use at least 8 characters');
const confirm = z.string().min(1, 'Confirm your password');
const matches = (v: { password: string; confirm: string }) => v.password === v.confirm;
const mismatch = { path: ['confirm'], message: 'Passwords do not match' };

export const logInSchema = z.object({ email, password });

export const signUpSchema = z
  .object({ email, password: newPassword, confirm })
  .refine(matches, mismatch);

export const resetPasswordSchema = z
  .object({
    token: z.string().min(1, 'Paste the code from your email'),
    password: newPassword,
    confirm,
  })
  .refine(matches, mismatch);

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
