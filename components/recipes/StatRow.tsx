import type { StatRowProps } from '@/types/recipe-types';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function StatRow({ stats }: StatRowProps) {
  return (
    <View className="flex-row border-y border-border py-4">
      {stats.map(({ label, value }) => (
        <View key={label} className="flex-1 items-center">
          <Text className="font-sans-bold text-subtitle">{value}</Text>
          <Text className="text-xs text-muted-foreground">{label}</Text>
        </View>
      ))}
    </View>
  );
}
