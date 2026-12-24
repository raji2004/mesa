import { FieldError } from '@/components/layout/FieldError';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { useResetPassword } from '@/hooks/use-auth';
import { useFormFields } from '@/hooks/use-form-fields';
import { useValidator } from '@/hooks/use-validator';
import { resetPasswordSchema, type ResetPasswordValues } from '@/lib/schemas/auth.schema';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Draft layout: the design has no reset screen. Opened by mesa://reset-password?token=… */
export default function ResetPassword() {
  const params = useLocalSearchParams<{ token?: string }>();
  const { form, setFormFields } = useFormFields<Partial<ResetPasswordValues>>({});
  const values: ResetPasswordValues = {
    token: form.token ?? params.token ?? '',
    password: form.password ?? '',
    confirm: form.confirm ?? '',
  };
  const { errors, validate } = useValidator({ store: values, schema: resetPasswordSchema });
  const { submit, data, isPending, error } = useResetPassword();
  const done = data !== undefined;
  const logIn = () => router.dismissTo('/log-in');
  const onSubmit = () => {
    if (!validate() || isPending) return;
    submit(values);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <TopBar title="Reset Password" onBack={logIn} />
      <KeyboardAvoider>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="gap-6 px-6 pb-10 pt-4">
          <View className="gap-3">
            <Text className="text-center font-serif-bold text-3xl leading-10 text-primary">
              {done ? 'Password updated.' : 'Choose a new password.'}
            </Text>
            <Text className="text-center text-muted-foreground">
              {done
                ? 'You have been signed out everywhere. Log in with your new password.'
                : 'Paste the code or link from your reset email.'}
            </Text>
          </View>
          {done ? null : (
            <View className="gap-4">
              <TextField
                label="Reset code"
                value={values.token}
                // A pasted link is cut down to the code inside it.
                onChangeText={(v) =>
                  setFormFields('token', v.match(/token=([^&\s]+)/)?.[1] ?? v.trim())
                }
                error={errors.token}
                placeholder="From your email"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TextField
                label="New password"
                secureTextEntry
                value={values.password}
                onChangeText={(v) => setFormFields('password', v)}
                error={errors.password}
                placeholder="••••••••"
                autoComplete="new-password"
              />
              <TextField
                label="Confirm password"
                secureTextEntry
                value={values.confirm}
                onChangeText={(v) => setFormFields('confirm', v)}
                error={errors.confirm}
                placeholder="••••••••"
              />
            </View>
          )}
          <FieldError message={error} />
          <Button
            disabled={isPending}
            onPress={done ? logIn : onSubmit}
            variant="container"
            className="h-auto rounded-xl py-5 shadow-xl">
            <Text className="font-sans-semibold text-lg text-on-primary-container">
              {done ? 'Log In' : 'Update Password'}
            </Text>
          </Button>
        </ScrollView>
      </KeyboardAvoider>
    </SafeAreaView>
  );
}
