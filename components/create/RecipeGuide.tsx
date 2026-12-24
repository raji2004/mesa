import { StepCard } from '@/components/create/StepCard';
import { FieldError } from '@/components/layout/FieldError';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import type { RecipeGuideProps } from '@/types/create-types';
import { Pressable, View } from 'react-native';

/** Second step of recipe creation: the method. */
export function RecipeGuide({
  form,
  setFormFields,
  errors,
  onBack,
  onPost,
  isPending,
  error,
}: RecipeGuideProps) {
  // Errors for fields on the first step are reported here too, next to the Post button.
  const message = error ?? Object.values(errors)[0];

  return (
    <View className="gap-8">
      <View className="flex-row items-center justify-between">
        <Text className="font-serif-bold text-3xl text-primary">Recipe Guide</Text>
        <Button
          onPress={() =>
            setFormFields('steps', [...form.steps, { text: '', minutes: '', ingredients: [] }])
          }
          variant="container"
          className="h-auto px-5 py-2.5 shadow-none active:scale-95">
          <Symbol name="add" size={20} className="text-white" />
          <Text className="text-base text-white">Add Step</Text>
        </Button>
      </View>

      {form.steps.map((step, i) => (
        <StepCard
          key={i}
          index={i}
          step={step}
          ingredients={form.ingredients}
          onChange={(next) =>
            setFormFields(
              'steps',
              form.steps.map((s, n) => (n === i ? next : s))
            )
          }
        />
      ))}

      <View className="items-center gap-6 pt-6">
        <FieldError message={message} />
        <Button
          disabled={isPending}
          onPress={onPost}
          variant="action"
          className="h-auto gap-3 px-16 py-5 shadow-xl shadow-orange-500/30 active:scale-95">
          <Text className="text-lg">Post to Mesa</Text>
          <Symbol name="send" />
        </Button>
        <View className="flex-row gap-8">
          <Pressable role="button" hitSlop={10} onPress={onBack}>
            <Text className="text-xs uppercase tracking-widest text-muted-foreground">
              Back to Details
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
