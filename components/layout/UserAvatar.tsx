import type { UserAvatarProps } from '@/types/layout-types';
import { Symbol } from '@/components/ui/symbol';
import { cn } from '@/lib/utils';
import { Image } from 'expo-image';
import { View } from 'react-native';

const SIZES = { sm: 32, md: 40, lg: 56, xl: 120, '2xl': 192 };

/** Without a photo it shows the design's blue default-user avatar. */
export function UserAvatar({ name, source, size = 'md', online }: UserAvatarProps) {
  const px = SIZES[size];
  return (
    <View>
      <View
        style={{ width: px, height: px }}
        className={cn(
          'items-center justify-center overflow-hidden rounded-full',
          !source && 'bg-avatar'
        )}>
        {source ? (
          <Image
            source={source}
            accessibilityLabel={name}
            contentFit="cover"
            style={{ width: px, height: px }}
          />
        ) : (
          <Symbol name="person" fill size={px * 0.75} className="text-avatar-foreground" />
        )}
      </View>
      {online ? (
        <View
          aria-label="Online"
          className="absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-background bg-primary-container"
        />
      ) : null}
    </View>
  );
}
