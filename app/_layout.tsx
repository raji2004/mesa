import '@/global.css';

import { LaunchAnimation } from '@/components/launch/LaunchAnimation';
import { loadThemePreference } from '@/lib/theme-preference';
import { useSignedIn } from '@/lib/api/session';
import { NuqsAdapter } from '@/lib/nuqs-adapter';
import { queryClient } from '@/lib/query-client';
import { NAV_THEME } from '@/lib/theme';
import { QueryClientProvider } from '@tanstack/react-query';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  NotoSerif_400Regular,
  NotoSerif_400Regular_Italic,
  NotoSerif_700Bold,
  NotoSerif_700Bold_Italic,
} from '@expo-google-fonts/noto-serif';
import { PortalHost } from '@rn-primitives/portal';
import { useFonts } from 'expo-font';
import { router, Stack, usePathname } from 'expo-router';
import { ThemeProvider } from 'expo-router/react-navigation';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import * as React from 'react';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

const PUBLIC = /^\/($|sign-up$|log-in$|reset-password$|recipe\/)/;

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    NotoSerif_400Regular,
    NotoSerif_400Regular_Italic,
    NotoSerif_700Bold,
    NotoSerif_700Bold_Italic,
  });

  const signedIn = useSignedIn();
  const [themed, setThemed] = React.useState(false);
  const [launched, setLaunched] = React.useState(false);
  const finishLaunch = React.useCallback(() => setLaunched(true), []);
  const pathname = usePathname();
  const ready = (loaded || !!error) && signedIn !== null && themed;

  React.useEffect(() => {
    loadThemePreference().finally(() => setThemed(true));
  }, []);

  React.useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  // Signed out, only the auth screens and public recipe links are open.
  React.useEffect(() => {
    if (ready && !signedIn && !PUBLIC.test(pathname)) router.replace('/');
  }, [ready, signedIn, pathname]);

  if (!ready) return null;

  return (
    <NuqsAdapter>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
          <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
          <Stack screenOptions={{ headerShown: false }} />
          <PortalHost />
          {launched ? null : <LaunchAnimation onDone={finishLaunch} />}
        </ThemeProvider>
      </QueryClientProvider>
    </NuqsAdapter>
  );
}
