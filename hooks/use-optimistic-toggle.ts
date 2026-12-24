import { useApiMutation } from '@/hooks/use-api';
import type { ApiResult } from '@/types/api-types';
import type { QueryKey } from '@tanstack/react-query';
import * as React from 'react';

/** Flips at once and rolls back if the server refuses. */
export function useOptimisticToggle(
  initial: boolean,
  save: (on: boolean) => Promise<ApiResult<null>>,
  invalidates?: QueryKey
) {
  const [override, setOverride] = React.useState<boolean>();
  const mutation = useApiMutation(
    async (next: boolean) => {
      const result = await save(next).catch((error: Error) => ({
        success: false as const,
        error: error.message,
      }));
      if (!result.success) setOverride(!next);
      return result;
    },
    { invalidates }
  );
  const on = override ?? initial;
  const toggle = () => {
    if (mutation.isPending) return;
    setOverride(!on);
    mutation.submit(!on);
  };
  return { on, toggle, error: mutation.error };
}
