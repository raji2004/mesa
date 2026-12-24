import { LaunchLetter } from '@/components/launch/LaunchLetter';
import type { LaunchWordmarkProps } from '@/types/launch-types';
import { View } from 'react-native';

export function LaunchWordmark({ still }: LaunchWordmarkProps) {
  return (
    <View className="flex-row gap-2">
      {[...'MESA'].map((letter, i) => (
        <LaunchLetter key={letter} letter={letter} delay={1000 + i * 110} still={still} />
      ))}
    </View>
  );
}
