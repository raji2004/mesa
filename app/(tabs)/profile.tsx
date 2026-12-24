import { IconButton } from '@/components/layout/IconButton';
import { QueryState } from '@/components/layout/QueryState';
import { TopBar } from '@/components/layout/TopBar';
import { ProfileRecipes } from '@/components/profile/ProfileRecipes';
import { useMe } from '@/hooks/use-profile';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
  const { data: profile, error, isPending } = useMe();

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <TopBar
        title="Profile"
        variant="profile"
        onBack={() => router.navigate('/explore')}
        right={
          <IconButton
            name="settings"
            label="Settings"
            iconClassName="text-emerald-900"
            onPress={() => router.push('/settings')}
          />
        }
      />
      {profile ? (
        <ProfileRecipes profile={profile} />
      ) : (
        <QueryState error={error} isPending={isPending} />
      )}
    </SafeAreaView>
  );
}
