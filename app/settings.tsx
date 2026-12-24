import { SectionHeader } from '@/components/layout/SectionHeader';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/button';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import { logOut } from '@/hooks/use-auth';
import { themeOptions } from '@/lib/options/settings.options';
import { router } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Draft layout: the design has no settings screen. */
export default function Settings() {
  const { colorScheme, setColorScheme } = useColorScheme();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <TopBar title="Settings" />
      <View className="gap-6 px-5">
        <View className="gap-3">
          <SectionHeader title="Appearance" />
          <SegmentedControl
            options={themeOptions}
            value={colorScheme ?? 'light'}
            onChange={setColorScheme}
          />
        </View>
        <Button
          variant="outline"
          onPress={async () => {
            await logOut();
            router.dismissTo('/');
          }}>
          <Text>Log Out</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
