import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { router } from 'expo-router';
import { Text } from '@/components/ui/text';
import { searchParams } from '@/lib/search-params';
import { useQueryState } from 'nuqs';
import { RecipeDetailsForm } from '@/components/create/RecipeDetailsForm';
import { RecipeGuide } from '@/components/create/RecipeGuide';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { IconButton } from '@/components/layout/IconButton';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { useRecipeForm } from '@/hooks/use-recipe-form';
import * as React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Create() {
  const [step, setStep] = useQueryState('step', searchParams.step);
  const scroll = React.useRef<React.ComponentRef<typeof ScrollView>>(null);
  const goTo = (next: 'details' | 'guide') => {
    setStep(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const studio = useRecipeForm(() => goTo('details'));
  const { form, setFormFields, errors, post, isPending, error } = studio;
  const fields = { form, setFormFields, errors };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <BrandHeader
        icon={null}
        className="h-20 px-8"
        right={
          <>
            <Button
              variant="ghost"
              size="sm"
              disabled={!studio.canSave || studio.isSaving}
              onPress={studio.saveDraft}
              className={cn(!studio.canSave && 'opacity-40')}>
              <Text className="text-primary">{studio.isSaving ? 'Saving…' : 'Save draft'}</Text>
            </Button>
            <IconButton
              name="edit_note"
              label="Recipe drafts"
              size={30}
              iconClassName="text-primary"
              onPress={() => router.push('/drafts')}
            />
          </>
        }
      />
      <View className="px-8">
        <FieldError message={studio.draftError} />
        {studio.isSaved && !studio.draftError ? (
          <Text variant="caption" className="text-center">
            Draft saved.
          </Text>
        ) : null}
      </View>
      <KeyboardAvoider>
        <ScrollView
          ref={scroll}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="px-6 pb-10 pt-6">
          {step === 'guide' ? (
            <RecipeGuide
              {...fields}
              onBack={() => goTo('details')}
              onPost={post}
              isPending={isPending}
              error={error}
            />
          ) : (
            <RecipeDetailsForm {...fields} onNext={() => goTo('guide')} />
          )}
        </ScrollView>
      </KeyboardAvoider>
    </SafeAreaView>
  );
}
