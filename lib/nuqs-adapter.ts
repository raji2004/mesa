import { router, useLocalSearchParams, usePathname } from 'expo-router';
import {
  unstable_createAdapterProvider as createAdapterProvider,
  type unstable_AdapterInterface as AdapterInterface,
} from 'nuqs/adapters/custom';
import * as React from 'react';

// nuqs ships no React Native adapter. This maps its URL state onto expo-router params.
// Supplying pathname and a snapshot keeps nuqs from reading the browser's `location`.
function useExpoRouterAdapter(): AdapterInterface {
  const params = useLocalSearchParams<Record<string, string>>();
  const pathname = usePathname();
  const searchParams = new URLSearchParams(params);
  const latest = React.useRef(searchParams);
  React.useEffect(() => {
    latest.current = searchParams;
  });

  const updateUrl = React.useCallback((search: URLSearchParams) => {
    const removed = [...latest.current.keys()].filter((key) => !search.has(key));
    latest.current = search;
    router.setParams({
      ...Object.fromEntries(removed.map((key) => [key, undefined])),
      ...Object.fromEntries(search),
    });
  }, []);
  // A copy, because nuqs edits the snapshot in place and removed keys are found by comparing.
  const getSearchParamsSnapshot = React.useCallback(() => new URLSearchParams(latest.current), []);

  return { searchParams, pathname, updateUrl, getSearchParamsSnapshot };
}

export const NuqsAdapter = createAdapterProvider(useExpoRouterAdapter);
