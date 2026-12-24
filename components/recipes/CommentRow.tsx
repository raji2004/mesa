import { UserAvatar } from '@/components/layout/UserAvatar';
import { Text } from '@/components/ui/text';
import { timeAgo } from '@/lib/dates';
import type { CommentRowProps } from '@/types/recipe-types';
import { View } from 'react-native';

export function CommentRow({ comment }: CommentRowProps) {
  const { author } = comment;
  return (
    <View className="flex-row gap-3">
      <UserAvatar name={author.display_name} source={author.avatar_url ?? undefined} size="sm" />
      <View className="flex-1">
        <View className="flex-row gap-2">
          <Text variant="label">{author.display_name}</Text>
          <Text variant="caption">{timeAgo(comment.created_at)}</Text>
        </View>
        <Text variant="small">{comment.body}</Text>
      </View>
    </View>
  );
}
