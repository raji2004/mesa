import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useSignedIn } from '@/lib/api/session';
import { IMAGES } from '@/lib/images';
import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, router, useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Welcome() {
  // Screens pushed on top keep this one mounted, so its light status bar must step aside.
  const focused = useIsFocused();
  if (useSignedIn()) return <Redirect href="/explore" />;

  return (
    <View className="flex-1 bg-black">
      {focused ? <StatusBar style="light" /> : null}
      <Image
        source={IMAGES.shakshuka}
        contentFit="cover"
        style={StyleSheet.absoluteFill}
        accessibilityLabel="Shakshuka"
      />
      <LinearGradient
        colors={['rgba(250,249,248,0.4)', 'transparent', 'rgba(26,28,28,0.8)']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView className="flex-1 justify-between px-8 pb-8 pt-6">
        <View className="flex-row items-center gap-3 self-center rounded-full bg-media-surface/80 px-10 py-4 shadow-xl shadow-black/10">
          <Symbol name="restaurant_menu" className="text-primary-container" />
          <Text className="font-serif-bold text-2xl tracking-[4px] text-primary-container">
            MESA
          </Text>
        </View>

        <View>
          <View className="overflow-hidden rounded-xl border border-white/10">
            <BlurView intensity={25} tint="dark" style={StyleSheet.absoluteFill} />
            {/* Slightly darker than the design so the white text stays readable. */}
            <View className="items-center bg-black/25 p-8">
              <Text className="text-center font-serif text-5xl leading-[60px] text-white">
                Discover.{'\n'}Cook.{'\n'}
                <Text className="font-serif text-5xl leading-[60px] text-media-accent">Rise.</Text>
              </Text>
              <Text className="mt-6 text-center text-lg leading-7 text-media-text/90">
                Your digital kitchen journal for the modern epicurean.
              </Text>
            </View>
          </View>

          <Button
            onPress={() => router.push('/sign-up')}
            variant="container"
            className="mt-12 h-auto gap-3 py-6 shadow-xl shadow-black/30 active:scale-95">
            <Text className="font-sans-semibold text-xl text-white">Get Started</Text>
            <Symbol name="arrow_forward" className="text-white" />
          </Button>
          <Pressable
            role="button"
            hitSlop={12}
            onPress={() => router.push('/log-in')}
            className="mt-6 flex-row justify-center gap-1.5">
            <Text className="text-sm uppercase tracking-widest text-media-muted/60">
              Already a member?
            </Text>
            <Text className="font-sans-bold text-sm uppercase tracking-widest text-white underline">
              Log In
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
