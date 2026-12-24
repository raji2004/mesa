import type { Option } from '@/types/options';

export const themeOptions = [
  { label: 'light', value: 'light' },
  { label: 'dark', value: 'dark' },
  { label: 'system', value: 'system' },
] as const satisfies readonly Option[];
