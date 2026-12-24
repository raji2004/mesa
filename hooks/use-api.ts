import type { ApiResult, MutationOptions, Page } from '@/types/api-types';
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryKey,
} from '@tanstack/react-query';

/** React Query over an API call: unwraps the result and surfaces the backend's error. */
export function useApiQuery<T>(
  queryKey: QueryKey,
  call: () => Promise<ApiResult<T>>,
  enabled = true
) {
  const query = useQuery({
    queryKey,
    queryFn: call,
    enabled,
    placeholderData: (previous) => previous,
  });
  const result = query.data;
  return {
    data: result?.success ? result.data : undefined,
    error: result?.success === false ? result.error : query.error?.message,
    isPending: enabled && query.isPending,
  };
}

/** The same for cursor-paged lists: `items` holds every page loaded so far. */
export function useApiList<T>(
  queryKey: QueryKey,
  call: (cursor?: string) => Promise<ApiResult<Page<T>>>,
  enabled = true
) {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => call(pageParam),
    enabled,
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => (last.success ? (last.data.next_cursor ?? undefined) : undefined),
  });
  const pages = query.data?.pages ?? [];
  const failed = pages.find((page) => !page.success);
  return {
    items: pages.flatMap((page) => (page.success ? page.data.items : [])),
    error: failed?.success === false ? failed.error : query.error?.message,
    isPending: enabled && query.isPending,
    refresh: () => void query.refetch(),
    isRefreshing: query.isRefetching && !query.isFetchingNextPage,
    loadMore: () => {
      if (query.hasNextPage && !query.isFetchingNextPage) query.fetchNextPage();
    },
  };
}

export function useApiMutation<TInput, T>(
  call: (input: TInput) => Promise<ApiResult<T>>,
  { invalidates, onDone }: MutationOptions = {}
) {
  const client = useQueryClient();
  const mutation = useMutation({
    mutationFn: call,
    onSuccess: async (result) => {
      if (!result.success) return;
      if (invalidates) await client.invalidateQueries({ queryKey: invalidates });
      onDone?.();
    },
  });
  return {
    submit: mutation.mutate,
    data: mutation.data?.success ? mutation.data.data : undefined,
    isPending: mutation.isPending,
    error: mutation.data?.success === false ? mutation.data.error : mutation.error?.message,
  };
}
