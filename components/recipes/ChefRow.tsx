import { FieldError } from '@/components/layout/FieldError';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useMe } from '@/hooks/use-profile';
import { useFollow } from '@/hooks/use-social';
import type { ChefRowProps } from '@/types/recipe-types';
import { View } from 'react-native';

export function ChefRow({ chef }: ChefRowProps) {
  const follow = useFollow(chef);
  const { data: me } = useMe();
  return (
    <View className="gap-1">
      <View className="flex-row items-center gap-3">
        <UserAvatar name={chef.display_name} source={chef.avatar_url ?? undefined} />
        <View className="flex-1">
          <Text variant="label">{chef.display_name}</Text>
          <Text variant="caption">{chef.rank}</Text>
        </View>
        {me && me.id !== chef.id ? (
          <Button variant="outline" size="sm" onPress={follow.toggle}>
            <Text>{follow.on ? 'Following' : 'Follow'}</Text>
          </Button>
        ) : null}
      </View>
      <FieldError message={follow.error} />
    </View>
  );
}
