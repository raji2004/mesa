import { Text } from '@/components/ui/text';
import type { ProfileStatsProps } from '@/types/profile-types';
import { View } from 'react-native';

export function ProfileStats({ stats }: ProfileStatsProps) {
  return (
    <View className="w-full flex-row border-y border-outline-variant/20 py-6">
      {stats.map(({ label, value }) => (
        <View key={label} className="flex-1 items-center">
          <Text className="font-sans-bold text-xl">{value}</Text>
          <Text className="font-sans-medium text-[10px] uppercase tracking-wider text-muted-foreground">
            {label}
          </Text>
        </View>
      ))}
    </View>
  );
}
