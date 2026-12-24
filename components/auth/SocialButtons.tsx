import * as React from 'react';
import type { SocialButtonsProps } from '@/types/auth-types';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/lib/theme';
import { cn } from '@/lib/utils';
import { View } from 'react-native';
import { AppleMark } from '@/components/auth/AppleMark';
import { GoogleMark } from '@/components/auth/GoogleMark';

export function SocialButtons({ rounded = 'rounded-lg' }: SocialButtonsProps) {
  const colors = useThemeColors();
  const [notice, setNotice] = React.useState('');
  const unavailable = (provider: string) => () =>
    setNotice(`${provider} sign-in is not available yet. Use your email.`);

  return (
    <View className="gap-3">
      <View className="flex-row gap-4">
        <Button
          variant="outline"
          onPress={unavailable('Google')}
          className={cn(
            'h-14 flex-1 gap-3 border-outline-variant/30 bg-surface-container-lowest active:bg-surface-container-low',
            rounded
          )}>
          <GoogleMark />
          <Text className="font-sans-semibold text-foreground">Google</Text>
        </Button>
        <Button
          variant="inverse"
          onPress={unavailable('Apple')}
          className={cn('h-14 flex-1 gap-3', rounded)}>
          <AppleMark color={colors.background} />
          <Text className="font-sans-semibold">Apple</Text>
        </Button>
      </View>
      {notice ? (
        <Text variant="caption" className="text-center">
          {notice}
        </Text>
      ) : null}
    </View>
  );
}
