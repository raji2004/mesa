import type { MessageBubbleProps } from '@/types/chat-types';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { View } from 'react-native';

/** `className` shapes the corners, which differ by position in a group. */
export function MessageBubble({ from, text, className }: MessageBubbleProps) {
  return (
    <View
      className={cn(
        'shrink rounded-lg px-5 py-3',
        from === 'me'
          ? 'bg-primary-container shadow-md shadow-black/15'
          : 'bg-surface-container-high',
        className
      )}>
      <Text className={cn('text-sm leading-6', from === 'me' && 'text-on-primary-container')}>
        {text}
      </Text>
    </View>
  );
}
