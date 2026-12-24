import type { RecipeValues } from '@/lib/schemas/recipe.schema';
import type { DraftPayload } from '@/types/draft-types';
import type { RecipeInput } from '@/types/recipe-types';

export const emptyRecipe: RecipeValues = {
  title: '',
  category: '',
  nationality: '',
  difficulty: 'Easy',
  servings: 4,
  prepMinutes: '',
  photos: [],
  ingredients: [],
  nutrition: '',
  dietary: [],
  tags: [],
  steps: [{ text: '', minutes: '', ingredients: [] }],
};

/** The form's shape as the API wants it. */
export function toRecipeInput(form: RecipeValues): RecipeInput {
  return {
    title: form.title.trim(),
    category: form.category,
    nationality: form.nationality.trim() || undefined,
    difficulty: form.difficulty,
    servings: form.servings,
    prep_time_minutes: Number(form.prepMinutes),
    media_gallery: form.photos,
    ingredients: form.ingredients,
    instructions: form.steps
      .filter((step) => step.text.trim())
      .map((step, i) => ({
        order: i + 1,
        text: step.text.trim(),
        ingredients: step.ingredients,
        duration_seconds: Number(step.minutes) ? Math.round(Number(step.minutes) * 60) : undefined,
      })),
    nutrition: { note: form.nutrition.trim() || undefined, labels: form.dietary },
    tags: form.tags,
  };
}

/** A draft may be half done, so empty values stay out and don't count as progress. */
export function toDraftPayload(form: RecipeValues): DraftPayload {
  const input = toRecipeInput(form);
  return {
    ...input,
    title: input.title || undefined,
    category: input.category || undefined,
    prep_time_minutes: input.prep_time_minutes || undefined,
  };
}

export function fromDraftPayload(draft: DraftPayload): RecipeValues {
  return {
    title: draft.title ?? '',
    category: draft.category ?? '',
    nationality: draft.nationality ?? '',
    difficulty: draft.difficulty ?? emptyRecipe.difficulty,
    servings: draft.servings ?? emptyRecipe.servings,
    prepMinutes: draft.prep_time_minutes ? String(draft.prep_time_minutes) : '',
    photos: draft.media_gallery ?? [],
    ingredients: (draft.ingredients ?? []).map(({ name, qty, unit }) => ({
      name,
      qty: qty ?? undefined,
      unit: unit ?? undefined,
    })),
    nutrition: draft.nutrition?.note ?? '',
    dietary: draft.nutrition?.labels ?? [],
    tags: draft.tags ?? [],
    steps: draft.instructions?.length
      ? draft.instructions.map((step) => ({
          text: step.text,
          minutes: step.duration_seconds ? String(step.duration_seconds / 60) : '',
          ingredients: step.ingredients ?? [],
        }))
      : emptyRecipe.steps,
  };
}
