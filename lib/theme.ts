import { DarkTheme, DefaultTheme, type Theme } from 'expo-router/react-navigation';
import { useColorScheme } from 'nativewind';

import tokens from '@/theme/tokens';

export const THEME = { light: tokens.light, dark: tokens.dark };

/** Raw colors for props that cannot take a className (placeholder, gradient, tab bar). */
export function useThemeColors() {
  const { colorScheme } = useColorScheme();
  return THEME[colorScheme ?? 'light'];
}

function navTheme(base: Theme, c: typeof tokens.light): Theme {
  return {
    ...base,
    colors: {
      background: c.background,
      border: c.border,
      card: c.card,
      notification: c.destructive,
      primary: c.primary,
      text: c.foreground,
    },
  };
}

export const NAV_THEME: Record<'light' | 'dark', Theme> = {
  light: navTheme(DefaultTheme, tokens.light),
  dark: navTheme(DarkTheme, tokens.dark),
};
