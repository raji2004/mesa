import type { Tokens } from '@/types/auth-types';
import { getItem, setItem } from '@/lib/storage';
import * as React from 'react';

const KEY = 'mesa.tokens';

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
  const raw = await getItem(KEY);
  const tokens = raw ? (JSON.parse(raw) as Tokens) : null;
  return tokens?.access_token ? tokens : null;
}

export async function setTokens(tokens: Tokens | null) {
  await setItem(KEY, tokens && JSON.stringify(tokens));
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
