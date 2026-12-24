import { BrandHeader } from '@/components/layout/BrandHeader';
import { SocialButtons } from '@/components/auth/SocialButtons';
import { FieldError } from '@/components/layout/FieldError';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { OrDivider } from '@/components/auth/OrDivider';
import { useRegister } from '@/hooks/use-auth';
import { useFormFields } from '@/hooks/use-form-fields';
import { useValidator } from '@/hooks/use-validator';
import { signUpSchema } from '@/lib/schemas/auth.schema';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignUp() {
  const { form, setFormFields } = useFormFields({ email: '', password: '', confirm: '' });
  const { errors, validate } = useValidator({ store: form, schema: signUpSchema });
  const { submit, isPending, error } = useRegister(() => router.push('/profile-setup'));
  const onSubmit = () => {
    if (!validate() || isPending) return;
    submit({ email: form.email, password: form.password });
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoider>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-6 pb-10">
          <BrandHeader
            icon="restaurant"
            className="h-16 justify-center"
            iconClassName="text-primary"
          />
          <View className="mb-10">
            <Text className="mb-3 text-center font-serif-bold text-4xl leading-[44px] text-primary">
              Welcome to your Table.
            </Text>
            <Text className="text-center text-lg leading-7 text-muted-foreground">
              Join our community of digital epicureans.
            </Text>
          </View>
          <View className="gap-4">
            <TextField
              label="Email address"
              size="lg"
              value={form.email}
              onChangeText={(v) => setFormFields('email', v)}
              error={errors.email}
              placeholder="epicurean@mesa.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <TextField
              label="Password"
              size="lg"
              value={form.password}
              onChangeText={(v) => setFormFields('password', v)}
              error={errors.password}
              placeholder="••••••••"
              secureTextEntry
              toggle={false}
              autoComplete="new-password"
            />
            <TextField
              label="Confirm password"
              size="lg"
              value={form.confirm}
              onChangeText={(v) => setFormFields('confirm', v)}
              placeholder="••••••••"
              secureTextEntry
              toggle={false}
              error={errors.confirm}
            />
          </View>
          <FieldError message={error} />
          <Button
            disabled={isPending}
            onPress={onSubmit}
            className="mt-6 h-16 rounded-xl shadow-lg active:scale-95">
            <Text className="text-lg">Sign Up</Text>
            <Symbol name="arrow_forward" className="text-primary-foreground" />
          </Button>
          <OrDivider
            className="py-8"
            textClassName="font-sans-medium text-sm text-muted-foreground"
          />
          <SocialButtons />
          <Pressable
            role="button"
            onPress={() => router.push('/log-in')}
            className="mt-12 flex-row justify-center gap-1.5">
            <Text className="text-muted-foreground">Already have an account?</Text>
            <Text className="font-sans-bold text-primary">Log In</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoider>
    </SafeAreaView>
  );
}
