import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import type { OrDividerProps } from '@/types/auth-types';
import { View } from 'react-native';

export function OrDivider({ className, textClassName }: OrDividerProps) {
  return (
    <View className={`flex-row items-center gap-4 ${className ?? ''}`}>
      <Separator className="flex-1" />
      <Text className={textClassName}>Or continue with</Text>
      <Separator className="flex-1" />
    </View>
  );
}
