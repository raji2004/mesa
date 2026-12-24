import type { ConversationRowProps } from '@/types/chat-types';
import { IconButton } from '@/components/layout/IconButton';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { Pressable, View } from 'react-native';

export function ConversationRow({ chat, onPress }: ConversationRowProps) {
  return (
    <View className="flex-row items-center">
      <Pressable
        role="button"
        onPress={onPress}
        className="flex-1 flex-row items-center gap-4 rounded-xl py-4 pl-4 pr-2 active:bg-surface-container-low">
        <UserAvatar name={chat.name} source={chat.image} size="lg" online={chat.online} />
        <View className="flex-1">
          <View className="flex-row items-baseline justify-between gap-2">
            <Text className="font-sans-bold text-lg" numberOfLines={1}>
              {chat.name}
            </Text>
            <Text className="font-sans-medium text-xs text-stone-500">{chat.time}</Text>
          </View>
          <Text
            numberOfLines={1}
            className={cn(
              'text-sm leading-6',
              chat.unread ? 'font-sans-medium text-muted-foreground' : 'text-stone-500'
            )}>
            {chat.preview}
          </Text>
        </View>
      </Pressable>
      <IconButton
        name="photo_camera"
        label={`Send ${chat.name} a photo`}
        iconClassName="text-stone-400"
      />
    </View>
  );
}
