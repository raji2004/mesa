import { Text } from '@/components/ui/text';
import { IMAGES } from '@/lib/images';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

export function MarketBanner() {
  return (
    <View className="h-48 justify-end overflow-hidden rounded-3xl">
      <Image source={IMAGES.market} contentFit="cover" style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={['transparent', 'rgba(15,82,56,0.9)']}
        style={StyleSheet.absoluteFill}
      />
      <View className="p-8">
        <Text className="font-serif-bold text-xl text-white">Shopping locally today?</Text>
        <Text className="font-sans-medium text-sm text-on-primary-container">
          Farmers markets nearby are open until 2 PM.
        </Text>
      </View>
    </View>
  );
}
