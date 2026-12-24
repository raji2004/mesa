import { CategoryField } from '@/components/create/CategoryField';
import { CustomTagsField } from '@/components/create/CustomTagsField';
import { DietaryTagsField } from '@/components/create/DietaryTagsField';
import { FieldLabel } from '@/components/create/FieldLabel';
import { IconInput } from '@/components/create/IconInput';
import { IngredientsField } from '@/components/create/IngredientsField';
import { SectionDivider } from '@/components/create/SectionDivider';
import { ShowcaseUpload } from '@/components/create/ShowcaseUpload';
import { FieldError } from '@/components/layout/FieldError';
import { Input } from '@/components/ui/input';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Stepper } from '@/components/ui/stepper';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { difficultyOptions } from '@/lib/options/recipe.options';
import type { RecipeDetailsFormProps } from '@/types/create-types';
import { View } from 'react-native';

export function RecipeDetailsForm({ form, setFormFields, errors, onNext }: RecipeDetailsFormProps) {
  return (
    <View className="gap-6">
      <Text className="mb-6 font-serif-bold-italic text-5xl leading-[60px] text-primary">
        The Studio
      </Text>
      <ShowcaseUpload value={form.photos} onChange={(v) => setFormFields('photos', v)} />
      <FieldError message={errors.photos} />

      <View className="gap-2">
        <FieldLabel>Recipe Title</FieldLabel>
        <Input
          className="rounded-xl"
          aria-label="Recipe title"
          placeholder="e.g. Artisanal Sourdough Boule"
          value={form.title}
          onChangeText={(v) => setFormFields('title', v)}
        />
        <FieldError message={errors.title} />
      </View>
      <CategoryField value={form.category} onChange={(v) => setFormFields('category', v)} />
      <FieldError message={errors.category} />
      <View className="gap-2">
        <FieldLabel>Prep Time</FieldLabel>
        <IconInput
          icon="schedule"
          placeholder="Total minutes, e.g. 45"
          keyboardType="number-pad"
          value={form.prepMinutes}
          onChangeText={(v) => setFormFields('prepMinutes', v)}
        />
        <FieldError message={errors.prepMinutes} />
      </View>
      <View className="gap-2">
        <FieldLabel>Nationality</FieldLabel>
        <IconInput
          icon="public"
          placeholder="Search region or cuisine..."
          value={form.nationality}
          onChangeText={(v) => setFormFields('nationality', v)}
        />
      </View>

      <SectionDivider />
      <View className="gap-4">
        <FieldLabel>Difficulty</FieldLabel>
        <SegmentedControl
          options={difficultyOptions}
          value={form.difficulty}
          onChange={(v) => setFormFields('difficulty', v)}
        />
      </View>
      <View className="gap-4">
        <FieldLabel>Servings</FieldLabel>
        <Stepper
          value={form.servings}
          onChange={(v) => setFormFields('servings', v)}
          unit="Portions"
        />
      </View>

      <SectionDivider />
      <IngredientsField
        value={form.ingredients}
        onChange={(v) => setFormFields('ingredients', v)}
      />
      <FieldError message={errors.ingredients} />

      <SectionDivider />
      <View className="gap-4">
        <FieldLabel>Nutritional Note</FieldLabel>
        <IconInput
          icon="nutrition"
          placeholder="e.g. 10g protein, 450 kcal"
          value={form.nutrition}
          onChangeText={(v) => setFormFields('nutrition', v)}
        />
      </View>
      <DietaryTagsField value={form.dietary} onChange={(v) => setFormFields('dietary', v)} />

      <SectionDivider />
      <CustomTagsField
        value={form.tags}
        onChange={(v) => setFormFields('tags', v)}
        context={{
          title: form.title,
          category: form.category || undefined,
          nationality: form.nationality || undefined,
          ingredients: form.ingredients.map((i) => i.name),
        }}
      />
      <FieldError message={errors.tags} />

      <Button
        onPress={onNext}
        variant="action"
        className="mt-6 h-auto gap-3 self-center px-20 py-5 shadow-xl shadow-orange-500/30 active:scale-95">
        <Text className="text-lg uppercase tracking-widest">Next</Text>
        <Symbol name="arrow_forward" />
      </Button>
    </View>
  );
}
