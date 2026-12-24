import type { UploadZoneProps } from '@/types/create-types';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

export function UploadZone({ title, hint, backdrop, onBrowse }: UploadZoneProps) {
  return (
    <View className="min-h-[300px] items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low p-8">
      {backdrop ? (
        <Image
          source={backdrop}
          contentFit="cover"
          style={[StyleSheet.absoluteFill, { opacity: 0.1 }]}
        />
      ) : null}
      <View className="mb-4 size-16 items-center justify-center rounded-full bg-primary-container shadow-md shadow-black/15">
        <Symbol name="cloud_upload" size={30} className="text-on-primary-container" />
      </View>
      <Text className="mb-1 font-serif-bold text-xl">{title}</Text>
      <Text className="mb-6 text-center text-[10px] uppercase tracking-wide text-muted-foreground">
        {hint}
      </Text>
      <Button onPress={onBrowse} className="h-auto px-8 py-3 shadow-black/15 active:scale-95">
        <Text className="font-sans-semibold text-base">Browse</Text>
      </Button>
    </View>
  );
}
