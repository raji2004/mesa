import { SocialButtons } from '@/components/auth/SocialButtons';
import { FieldError } from '@/components/layout/FieldError';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { OrDivider } from '@/components/auth/OrDivider';
import { useForgotPassword, useLogIn } from '@/hooks/use-auth';
import { useFormFields } from '@/hooks/use-form-fields';
import { useValidator } from '@/hooks/use-validator';
import { logInSchema } from '@/lib/schemas/auth.schema';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text, textVariants } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LogIn() {
  const { form, setFormFields } = useFormFields({ email: '', password: '' });
  const { errors, validate } = useValidator({ store: form, schema: logInSchema });
  const { submit, isPending, error } = useLogIn(() => router.replace('/explore'));
  const forgot = useForgotPassword();
  // The server answers the same whether or not the account exists.
  const sent = forgot.data !== undefined;
  const onSubmit = () => {
    if (!validate() || isPending) return;
    submit(form);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoider>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="grow justify-center gap-6 px-6 py-8">
          <View className="mb-6 items-center">
            <View className="mb-6 size-16 items-center justify-center rounded-lg bg-primary-container shadow-xl shadow-black/10">
              <Symbol name="restaurant_menu" size={36} className="text-on-primary-container" />
            </View>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className="mb-2 text-center font-serif-bold text-3xl leading-10 text-primary">
              Welcome to your Table.
            </Text>
            <Text className="text-center font-sans-medium text-sm uppercase tracking-wide text-muted-foreground">
              Curation for the Modern Epicurean
            </Text>
          </View>
          <View className="gap-4">
            <TextField
              label="Email address"
              labelClassName="font-sans-semibold"
              placeholder="gourmet@mesa.com"
              value={form.email}
              onChangeText={(v) => setFormFields('email', v)}
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <TextField
              label="Password"
              labelClassName="font-sans-semibold"
              placeholder="••••••••"
              secureTextEntry
              value={form.password}
              onChangeText={(v) => setFormFields('password', v)}
              error={errors.password}
              autoComplete="current-password"
            />
          </View>
          <View className="flex-row justify-between">
            <Pressable role="button" hitSlop={8} onPress={() => router.push('/reset-password')}>
              <Text className="font-sans-semibold text-xs text-muted-foreground">
                Have a reset code?
              </Text>
            </Pressable>
            <Pressable
              role="button"
              hitSlop={8}
              disabled={!form.email || forgot.isPending}
              onPress={() => forgot.submit(form.email.trim())}>
              <Text className="font-sans-semibold text-xs text-primary">
                {sent ? 'Check your email for a reset link' : 'Forgot password?'}
              </Text>
            </Pressable>
          </View>
          <FieldError message={error ?? forgot.error} />
          <Button
            disabled={isPending}
            onPress={onSubmit}
            variant="container"
            className="h-auto rounded-xl py-5">
            <Text className="font-sans-semibold text-lg text-on-primary-container">Sign In</Text>
          </Button>
          <OrDivider
            className="pt-2"
            textClassName={textVariants({
              variant: 'eyebrowLg',
              className: 'font-sans-semibold tracking-[2px] text-muted-foreground',
            })}
          />
          <SocialButtons rounded="rounded-xl" />
          <Pressable
            role="button"
            onPress={() => router.push('/sign-up')}
            className="flex-row justify-center gap-1.5 pt-4">
            <Text className="font-sans-medium text-muted-foreground">New to Mesa?</Text>
            <Text className="font-sans-bold text-primary">Create Account</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoider>
    </SafeAreaView>
  );
}
