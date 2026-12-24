import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFound() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center gap-4 bg-background px-8">
      <Text variant="title" className="text-center">
        This screen doesn’t exist.
      </Text>
      <Button onPress={() => router.replace('/')}>
        <Text>Go to home</Text>
      </Button>
    </SafeAreaView>
  );
}
