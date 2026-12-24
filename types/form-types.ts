import type { z } from 'zod';

export type ValidatorOptions<T extends z.ZodType> = { store: unknown; schema: T };

export type FieldErrors<T extends z.ZodType> = Partial<Record<keyof z.infer<T> & string, string>>;
