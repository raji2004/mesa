import { useState } from 'react';

/** One state object per form, with a single typed updater. */
export function useFormFields<T extends object>(initial: T) {
  const [form, setForm] = useState(initial);
  const setFormFields = <K extends keyof T>(key: K, value: T[K]) =>
    setForm((current) => ({ ...current, [key]: value }));
  return { form, setForm, setFormFields };
}
