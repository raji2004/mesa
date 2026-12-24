import type { Tokens } from '@/types/auth-types';
import * as SecureStore from 'expo-secure-store';
import * as React from 'react';
import { Platform } from 'react-native';

const KEY = 'mesa.tokens';
const web = Platform.OS === 'web';

// null until storage has been read once.
let signedIn: boolean | null = null;
const listeners = new Set<() => void>();

function setSignedIn(next: boolean) {
  if (signedIn === next) return;
  signedIn = next;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export async function getTokens(): Promise<Tokens | null> {
  const raw = web ? localStorage.getItem(KEY) : await SecureStore.getItemAsync(KEY);
  const tokens = raw ? (JSON.parse(raw) as Tokens) : null;
  return tokens?.access_token ? tokens : null;
}

export async function setTokens(tokens: Tokens | null) {
  const value = tokens && JSON.stringify(tokens);
  if (web) {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } else if (value) await SecureStore.setItemAsync(KEY, value);
  else await SecureStore.deleteItemAsync(KEY);
  setSignedIn(!!tokens);
}

/** Whether someone is signed in; null while that is still being read. */
export function useSignedIn() {
  React.useEffect(() => {
    getTokens().then(
      (tokens) => setSignedIn(!!tokens),
      () => setSignedIn(false)
    );
  }, []);
  return React.useSyncExternalStore(
    subscribe,
    () => signedIn,
    () => signedIn
  );
}
