import { AvatarPicker } from '@/components/auth/AvatarPicker';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { IconButton } from '@/components/layout/IconButton';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { FieldError } from '@/components/layout/FieldError';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { useFormFields } from '@/hooks/use-form-fields';
import { useMe, useSaveProfile } from '@/hooks/use-profile';
import { useValidator } from '@/hooks/use-validator';
import { interestOptions } from '@/lib/options/profile.options';
import {
  BIO_LIMIT,
  profileSetupSchema,
  type ProfileSetupValues,
} from '@/lib/schemas/profile-setup.schema';
import { cn } from '@/lib/utils';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LABEL = 'font-sans-bold text-sm tracking-wider text-primary';

export default function ProfileSetup() {
  const { data: me } = useMe();
  // The same form serves first-time setup and later edits.
  const editing = !!useLocalSearchParams().edit;
  const leave = () => (editing ? router.back() : router.replace('/explore'));
  // Fields show the saved profile until the person changes them.
  const { form, setFormFields } = useFormFields<Partial<ProfileSetupValues>>({});
  const values: ProfileSetupValues = {
    name: form.name ?? me?.display_name ?? '',
    bio: form.bio ?? me?.bio ?? '',
    interests: form.interests ?? me?.interests ?? [],
    avatarUrl: form.avatarUrl ?? me?.avatar_url ?? undefined,
  };
  const { errors, validate } = useValidator({ store: values, schema: profileSetupSchema });
  const { submit, isPending, error } = useSaveProfile(leave);
  const toggle = (item: string) =>
    setFormFields(
      'interests',
      values.interests.includes(item)
        ? values.interests.filter((x) => x !== item)
        : [...values.interests, item]
    );
  const onSubmit = () => {
    if (!validate() || isPending) return;
    submit(values);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <BrandHeader
        titleClassName="not-italic text-xl tracking-[4px] uppercase font-serif-bold"
        right={
          <IconButton name="close" label="Close" iconClassName="text-stone-500" onPress={leave} />
        }
      />
      <KeyboardAvoider>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-6 pb-8 pt-8">
          <Text className="mb-4 text-center font-serif-bold text-4xl leading-[44px] text-primary">
            {editing ? 'Edit your profile.' : 'Let’s set your Table.'}
          </Text>
          <Text className="mb-12 text-center text-lg leading-7 text-muted-foreground">
            Introduce your culinary identity to the Mesa community.
          </Text>

          <AvatarPicker
            name={values.name}
            value={values.avatarUrl}
            onChange={(url) => setFormFields('avatarUrl', url)}
          />

          <View className="gap-10">
            <TextField
              label="Display Name"
              labelClassName={LABEL}
              size="lg"
              value={values.name}
              onChangeText={(v) => setFormFields('name', v)}
              error={errors.name}
              placeholder="How should we call you?"
            />
            <TextField
              label="Bio (Optional)"
              labelClassName={LABEL}
              hint={`${values.bio.length} / ${BIO_LIMIT}`}
              multiline
              maxLength={BIO_LIMIT}
              value={values.bio}
              onChangeText={(v) => setFormFields('bio', v)}
              error={errors.bio}
              placeholder="Tell us about your culinary journey..."
            />
            <View>
              <Text className={cn('mb-4 ml-4 uppercase', LABEL)}>Interests</Text>
              <View className="flex-row flex-wrap gap-3">
                {interestOptions.map(({ label, value }) => {
                  const on = values.interests.includes(value);
                  return (
                    <Pressable
                      key={value}
                      role="checkbox"
                      aria-checked={on}
                      onPress={() => toggle(value)}
                      className={cn(
                        'rounded-full px-6 py-3',
                        on ? 'bg-primary' : 'bg-surface-container-high'
                      )}>
                      <Text
                        className={cn(
                          'font-sans-medium text-sm',
                          on ? 'text-primary-foreground' : 'text-muted-foreground'
                        )}>
                        {label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoider>
      {/* Docked under the form, so it never hides bio or interests. */}
      <View className="px-8 pb-2 pt-3">
        <FieldError message={error} />
        <Button
          disabled={isPending}
          onPress={onSubmit}
          variant="accent"
          className="h-auto gap-3 py-6 shadow-lg shadow-orange-500/30">
          <Text className="text-lg">{editing ? 'Save Changes' : 'Finish Setup'}</Text>
          <Symbol name="arrow_forward" />
        </Button>
        {editing ? null : (
          <Text className="mt-4 text-center text-[10px] uppercase tracking-[2px] text-muted-foreground">
            By finishing, you agree to our Epicurean Guidelines
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}
