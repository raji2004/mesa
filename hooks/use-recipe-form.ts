import { useDeleteDraft, useDraft, useSaveDraft } from '@/hooks/use-drafts';
import { useFormFields } from '@/hooks/use-form-fields';
import { useCreateRecipe } from '@/hooks/use-recipes';
import { useValidator } from '@/hooks/use-validator';
import { emptyRecipe, fromDraftPayload, toDraftPayload, toRecipeInput } from '@/lib/recipe-form';
import { recipeSchema } from '@/lib/schemas/recipe.schema';
import { router, useLocalSearchParams } from 'expo-router';
import * as React from 'react';

export function useRecipeForm(onReset: () => void) {
  const { form, setForm, setFormFields } = useFormFields(emptyRecipe);
  const { errors, validate } = useValidator({ store: form, schema: recipeSchema });
  // The route's `draft` is the draft being written, or "new-<time>" to start over.
  const { draft: param } = useLocalSearchParams<{ draft?: string }>();
  const fresh = !!param?.startsWith('new');
  const draftId = fresh ? undefined : param;
  const draft = useDraft(draftId);
  // What the form was last filled from, so that happens once and edits are kept.
  const [loaded, setLoaded] = React.useState<string>();
  // The form as last saved; any edit since makes a different object.
  const [saved, setSaved] = React.useState<typeof form>();
  const saving = React.useRef(form);

  // Filled while rendering, as React advises for state that follows a changed input.
  if (fresh && loaded !== param) {
    setLoaded(param);
    setForm(emptyRecipe);
  } else if (draftId && draft.data?.id === draftId && loaded !== draftId) {
    setLoaded(draftId);
    setForm(fromDraftPayload(draft.data.payload));
  }

  const removeDraft = useDeleteDraft();
  const save = useSaveDraft((id) => {
    setLoaded(id);
    setSaved(saving.current);
    router.setParams({ draft: id });
  });

  const reset = () => {
    setLoaded(undefined);
    setForm(emptyRecipe);
    router.setParams({ draft: undefined });
    onReset();
  };

  const create = useCreateRecipe(() => {
    if (draftId) removeDraft.submit(draftId);
    reset();
    router.navigate('/explore');
  });
  const post = () => {
    if (!validate() || create.isPending) return;
    create.submit(toRecipeInput(form));
  };
  const saveDraft = () => {
    if (save.isPending) return;
    saving.current = form;
    save.submit({ id: draftId, payload: toDraftPayload(form) });
  };

  return {
    form,
    setFormFields,
    errors,
    post,
    isPending: create.isPending,
    error: create.error,
    saveDraft,
    isSaving: save.isPending,
    isSaved: saved === form,
    // Once the form holds the draft, a failed re-read of it no longer matters.
    draftError: save.error ?? (loaded === draftId ? undefined : draft.error),
    // Nothing to keep until something has been filled in.
    canSave: form !== emptyRecipe,
  };
}
