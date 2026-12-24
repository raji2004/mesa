import { MessageBubble } from '@/components/chat/MessageBubble';
import { SharedRecipeCard } from '@/components/chat/SharedRecipeCard';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { MessageGroupViewProps } from '@/types/chat-types';
import { router } from 'expo-router';
import { View } from 'react-native';

/** The corner that points at the sender is squared, as in the design. */
const corners = {
  me: { bottom: 'rounded-br-none', top: 'rounded-tr-none', round: 'rounded-xl' },
  them: { bottom: 'rounded-bl-none', top: 'rounded-tl-none', round: 'rounded-xl' },
};

export function MessageGroupView({ group, conversation }: MessageGroupViewProps) {
  const { from, texts = [], recipe, status, avatar } = group;
  const mine = from === 'me';
  const bubbles = texts.map(({ text, corner }, i) => (
    <MessageBubble
      key={i}
      from={from}
      text={text}
      className={cn(corner && corners[from][corner], !mine && avatar && i > 0 && 'ml-11')}
    />
  ));
  const face = avatar ? <UserAvatar name={conversation.name} source={avatar} size="sm" /> : null;

  if (recipe) {
    return (
      <View className="max-w-[90%] flex-row gap-3">
        {face}
        <SharedRecipeCard
          title={recipe.title}
          author={conversation.name}
          rating={recipe.rating}
          image={recipe.image}
          onView={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
        />
      </View>
    );
  }

  if (mine) {
    return (
      <View className="max-w-[85%] items-end gap-1 self-end">
        {bubbles}
        {status ? (
          <Text className="mt-1 text-[10px] uppercase tracking-widest text-stone-400">
            {status}
          </Text>
        ) : null}
      </View>
    );
  }

  if (!avatar) {
    return (
      <View className="max-w-[85%] flex-row gap-3">
        <View className="w-8" />
        {bubbles}
      </View>
    );
  }

  return (
    <View className="max-w-[85%] items-start gap-1">
      <View className="flex-row items-end gap-3">
        {face}
        {bubbles[0]}
      </View>
      {bubbles.slice(1)}
    </View>
  );
}
