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
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Create() {
  const [step, setStep] = useQueryState('step', searchParams.step);
  const scroll = React.useRef<React.ComponentRef<typeof ScrollView>>(null);
  const goTo = (next: 'details' | 'guide') => {
    setStep(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const { form, setFormFields, errors, post, isPending, error } = useRecipeForm(() =>
    goTo('details')
  );
  const fields = { form, setFormFields, errors };
  const [notice, setNotice] = React.useState('');

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <BrandHeader
        icon={null}
        className="h-20 px-8"
        right={
          <IconButton
            name="edit_note"
            label="Recipe drafts"
            size={30}
            iconClassName="text-primary"
            onPress={() => setNotice('Recipe drafts are not available yet.')}
          />
        }
      />
      {notice ? (
        <Text variant="caption" className="px-8 text-center">
          {notice}
        </Text>
      ) : null}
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
