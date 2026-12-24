import { createDraft, deleteDraft, getDraft, getDrafts, updateDraft } from '@/api/drafts/draft-api';
import { useApiMutation, useApiQuery } from '@/hooks/use-api';
import type { DraftSave } from '@/types/draft-types';
import { useQueryClient } from '@tanstack/react-query';

export const useDrafts = () => useApiQuery(['drafts'], getDrafts);

export const useDraft = (id?: string) =>
  useApiQuery(['drafts', id], () => getDraft(id as string), !!id);

export function useSaveDraft(onSaved: (id: string) => void) {
  const client = useQueryClient();
  return useApiMutation(async ({ id, payload }: DraftSave) => {
    let result = id ? await updateDraft(id, payload) : await createDraft(payload);
    // Deleted from the list while still open in the studio: keep the work as a new draft.
    if (!result.success && result.code === 'not_found') result = await createDraft(payload);
    if (result.success) {
      // Reopening must show this save, not an older cached copy.
      client.setQueryData(['drafts', result.data.id], result);
      await client.invalidateQueries({ queryKey: ['drafts'], exact: true });
      onSaved(result.data.id);
    }
    return result;
  });
}

export const useDeleteDraft = () => useApiMutation(deleteDraft, { invalidates: ['drafts'] });
