import { getItem, setItem } from '@/lib/storage';
import type { ThemePreference } from '@/types/theme-types';
import { colorScheme } from 'nativewind';
import * as React from 'react';

const KEY = 'mesa.theme';

let preference: ThemePreference = 'system';
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

function apply(next: ThemePreference) {
  preference = next;
  colorScheme.set(next);
  listeners.forEach((listener) => listener());
}

export async function loadThemePreference() {
  const saved = (await getItem(KEY)) as ThemePreference | null;
  if (saved) apply(saved);
}

export async function setThemePreference(next: ThemePreference) {
  apply(next);
  await setItem(KEY, next);
}

/** What the person picked, which for "system" differs from the colors on screen. */
export function useThemePreference() {
  const read = () => preference;
  return React.useSyncExternalStore(subscribe, read, read);
}
