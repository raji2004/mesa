import type { IconButtonProps } from '@/types/layout-types';
import { Symbol } from '@/components/ui/symbol';
import { cn } from '@/lib/utils';
import { Pressable } from 'react-native';

/** Bare header/toolbar icon with a 40px touch target. */
export function IconButton({
  name,
  label,
  size = 24,
  fill,
  className,
  iconClassName,
  onPress,
}: IconButtonProps) {
  return (
    <Pressable
      role="button"
      aria-label={label}
      hitSlop={6}
      onPress={onPress}
      className={cn(
        'h-10 w-10 items-center justify-center rounded-full active:opacity-60',
        className
      )}>
      <Symbol name={name} size={size} fill={fill} className={iconClassName} />
    </Pressable>
  );
}
