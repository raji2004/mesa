import { z } from 'zod';

const email = z.email('Enter a valid email address');
const password = z.string().min(1, 'Enter your password');

export const logInSchema = z.object({ email, password });

export const signUpSchema = z
  .object({
    email,
    password: z.string().min(8, 'Use at least 8 characters'),
    confirm: z.string().min(1, 'Confirm your password'),
  })
  .refine((v) => v.password === v.confirm, {
    path: ['confirm'],
    message: 'Passwords do not match',
  });
