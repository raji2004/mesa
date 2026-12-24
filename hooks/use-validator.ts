import { useState } from 'react';
import type { FieldErrors, ValidatorOptions } from '@/types/form-types';
import type { z } from 'zod';

/**
 * Validates one form-state object against a zod schema and keeps the first message
 * per field. `validate()` returns true when the store is valid.
 */
export function useValidator<T extends z.ZodType>({ store, schema }: ValidatorOptions<T>) {
  const [errors, setErrors] = useState<FieldErrors<T>>({});

  const validate = () => {
    const result = schema.safeParse(store);
    const next: Record<string, string> = {};
    for (const issue of result.error?.issues ?? []) {
      const key = String(issue.path[0] ?? '');
      next[key] ??= issue.message;
    }
    setErrors(next as FieldErrors<T>);
    return result.success;
  };

  return { errors, validate };
}
