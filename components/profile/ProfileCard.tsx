import { ProfileStats } from '@/components/profile/ProfileStats';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/lib/theme';
import type { ProfileCardProps } from '@/types/profile-types';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { View } from 'react-native';

export function ProfileCard({ profile }: ProfileCardProps) {
  const colors = useThemeColors();
  const { display_name: name, avatar_url, rank, bio, total_xp: xp, next_rank_xp } = profile;
  // There is no next threshold at the top rank.
  const target = next_rank_xp ?? xp;

  return (
    <View className="mb-8 items-center rounded-xl bg-surface-container-low p-8 shadow-xl shadow-emerald-900/10">
      <View className="mb-6">
        <LinearGradient
          colors={[colors.brown, colors['secondary-container']]}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
          style={{ width: 128, height: 128, borderRadius: 64, padding: 4 }}>
          <UserAvatar name={name} source={avatar_url ?? undefined} size="xl" />
        </LinearGradient>
        <View className="absolute -bottom-2 self-center rounded-full border border-white/20 bg-rank px-4 py-1 shadow-lg shadow-black/20">
          <Text className="font-sans-bold text-[10px] uppercase tracking-wider text-white">
            {rank}
          </Text>
        </View>
      </View>
      <Text className="mb-1 font-serif-bold text-3xl">{name}</Text>
      <Text className="mb-6 text-center text-sm text-muted-foreground">{bio}</Text>

      <View className="mb-8 w-full">
        <View className="mb-2 flex-row justify-between">
          <Text className="font-sans-bold text-xs text-primary">XP PROGRESS</Text>
          <Text className="text-xs text-muted-foreground">
            {xp.toLocaleString('en-US')} / {target.toLocaleString('en-US')}
          </Text>
        </View>
        <View
          role="progressbar"
          aria-label="XP progress"
          className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
          <View
            className="h-full rounded-full bg-primary"
            style={{ width: `${target ? (xp / target) * 100 : 0}%` }}
          />
        </View>
      </View>

      <ProfileStats
        stats={[
          { label: 'Recipes', value: String(profile.recipe_count ?? 0) },
          { label: 'Followers', value: String(profile.follower_count ?? 0) },
          { label: 'Following', value: String(profile.following_count ?? 0) },
          { label: 'Remakes', value: String(profile.remake_count ?? 0) },
        ]}
      />

      <Button
        variant="ghost"
        onPress={() => router.push({ pathname: '/profile-setup', params: { edit: '1' } })}
        className="mt-6 h-auto w-full bg-primary/10 py-3 active:bg-primary/20">
        <Symbol name="edit" size={16} className="text-primary" />
        <Text className="text-base text-primary">Edit Profile</Text>
      </Button>
    </View>
  );
}
