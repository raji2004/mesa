import { Input } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import type { IconInputProps } from '@/types/create-types';
import { View } from 'react-native';

export function IconInput({ icon, ...props }: IconInputProps) {
  return (
    <View className="justify-center">
      <Input className="rounded-xl pl-12" aria-label={props.placeholder} {...props} />
      <View pointerEvents="none" className="absolute left-4">
        <Symbol name={icon} className="text-outline" />
      </View>
    </View>
  );
}
