import { IconButton } from '@/components/layout/IconButton';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { TopBarProps } from '@/types/layout-types';
import { router } from 'expo-router';
import { View } from 'react-native';

const styles = {
  default: {
    bar: 'gap-1 px-3',
    icon: 'arrow_back',
    iconClass: 'text-primary',
    title: 'text-subtitle text-primary',
  },
  centered: {
    bar: 'border-b border-surface-container px-4',
    icon: 'arrow_back',
    iconClass: 'text-primary-container',
    title: 'text-center text-2xl text-primary-container',
  },
  profile: {
    bar: 'gap-2 px-4',
    icon: 'arrow_back_ios',
    iconClass: 'text-emerald-900',
    title: 'text-2xl text-emerald-900 dark:text-emerald-100',
  },
} as const;

/** Back + title bar (BrandHeader is for tab roots). */
export function TopBar({ title, right, variant = 'default', onBack }: TopBarProps) {
  const style = styles[variant];
  return (
    <View className={cn('h-16 flex-row items-center', style.bar)}>
      <IconButton
        name={style.icon}
        label="Back"
        iconClassName={style.iconClass}
        onPress={onBack ?? (() => router.back())}
      />
      <Text className={cn('flex-1 font-serif-bold', style.title)} numberOfLines={1}>
        {title}
      </Text>
      {right}
      {/* Balances the back button so the title stays centred. */}
      {variant === 'centered' && !right ? <View className="w-10" /> : null}
    </View>
  );
}
