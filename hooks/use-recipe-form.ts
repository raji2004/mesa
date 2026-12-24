import { useFormFields } from '@/hooks/use-form-fields';
import { useCreateRecipe } from '@/hooks/use-recipes';
import { useValidator } from '@/hooks/use-validator';
import { recipeSchema, type RecipeValues } from '@/lib/schemas/recipe.schema';
import type { RecipeInput } from '@/types/recipe-types';
import { router } from 'expo-router';

const initial: RecipeValues = {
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
function toInput(form: RecipeValues): RecipeInput {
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

export function useRecipeForm(onReset: () => void) {
  const { form, setForm, setFormFields } = useFormFields(initial);
  const { errors, validate } = useValidator({ store: form, schema: recipeSchema });
  const create = useCreateRecipe(() => {
    setForm(initial);
    onReset();
    router.navigate('/explore');
  });
  const post = () => {
    if (!validate() || create.isPending) return;
    create.submit(toInput(form));
  };
  return { form, setFormFields, errors, post, isPending: create.isPending, error: create.error };
}
