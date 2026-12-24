import type { SectionHeaderProps } from '@/types/layout-types';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

export function SectionHeader({ title, aside }: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <Text variant="subtitle">{title}</Text>
      {typeof aside === 'string' ? <Text variant="overline">{aside}</Text> : aside}
    </View>
  );
}
