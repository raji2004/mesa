import { IconButton } from '@/components/layout/IconButton';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { Text } from '@/components/ui/text';
import type { ThreadHeaderProps } from '@/types/chat-types';
import { router } from 'expo-router';
import { View } from 'react-native';

export function ThreadHeader({ conversation }: ThreadHeaderProps) {
  return (
    <View className="flex-row items-center gap-3 px-4 py-3 shadow-sm shadow-black/5">
      <IconButton
        name="arrow_back"
        label="Back"
        iconClassName="text-primary"
        onPress={() => router.back()}
      />
      {conversation ? (
        <UserAvatar
          name={conversation.name}
          source={conversation.headerImage ?? conversation.image}
          online={conversation.online}
        />
      ) : null}
      <View className="flex-1">
        <Text className="font-serif-bold text-lg text-primary" numberOfLines={1}>
          {conversation?.name}
        </Text>
        {conversation?.title ? (
          <Text variant="eyebrow" className="font-sans-semibold text-stone-500">
            {conversation.title}
          </Text>
        ) : null}
      </View>
      <IconButton name="videocam" label="Video call" iconClassName="text-primary" />
      <IconButton
        name="settings"
        label="Settings"
        iconClassName="text-primary"
        onPress={() => router.push('/settings')}
      />
    </View>
  );
}
