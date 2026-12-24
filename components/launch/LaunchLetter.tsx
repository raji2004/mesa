import { Text } from '@/components/ui/text';
import type { LaunchLetterProps } from '@/types/launch-types';
import * as React from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';

export function LaunchLetter({ letter, delay, still }: LaunchLetterProps) {
  const rise = useSharedValue(still ? 1 : 0);

  React.useEffect(() => {
    if (!still) rise.set(withDelay(delay, withSpring(1, { damping: 12 })));
  }, [still, delay, rise]);

  const style = useAnimatedStyle(() => ({
    opacity: Math.min(rise.get(), 1),
    transform: [{ translateY: (1 - rise.get()) * 24 }],
  }));

  return (
    <Animated.View style={style}>
      <Text className="font-serif-bold text-display text-media-surface">{letter}</Text>
    </Animated.View>
  );
}
