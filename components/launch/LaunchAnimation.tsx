import { LaunchWordmark } from '@/components/launch/LaunchWordmark';
import { LOGO } from '@/lib/logo';
import { THEME } from '@/lib/theme';
import type { LaunchAnimationProps } from '@/types/launch-types';
import { StatusBar } from 'expo-status-bar';
import * as React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const SIZE = 220;
const LEAVE_AT = 2200;
// Matches the native splash screen in both color modes.
const colors = THEME.light;

/** Plays once per launch, over the first screen: the table is drawn, then the flame lands. */
export function LaunchAnimation({ onDone }: LaunchAnimationProps) {
  const still = useReducedMotion();
  const draw = useSharedValue(still ? 1 : 0);
  const flame = useSharedValue(still ? 1 : 0);
  const ripple = useSharedValue(0);
  const leave = useSharedValue(0);

  React.useEffect(() => {
    if (!still) {
      draw.set(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.cubic) }));
      flame.set(withDelay(750, withSpring(1, { damping: 9, stiffness: 160 })));
      ripple.set(withDelay(850, withTiming(1, { duration: 800 })));
    }
    leave.set(
      withDelay(
        still ? 600 : LEAVE_AT,
        withTiming(1, { duration: 450 }, () => scheduleOnRN(onDone))
      )
    );
  }, [still, draw, flame, ripple, leave, onDone]);

  const stroke = useAnimatedProps(() => ({ strokeDashoffset: LOGO.length * (1 - draw.get()) }));
  const overlay = useAnimatedStyle(() => ({ opacity: 1 - leave.get() }));
  const mark = useAnimatedStyle(() => ({ transform: [{ scale: 1 + leave.get() * 0.25 }] }));
  const drop = useAnimatedStyle(() => ({
    opacity: Math.min(flame.get(), 1),
    transform: [{ translateY: (1 - flame.get()) * -60 }, { scale: flame.get() }],
  }));
  const ring = useAnimatedStyle(() => ({
    opacity: (1 - ripple.get()) * (ripple.get() ? 0.5 : 0),
    transform: [{ scale: 0.4 + ripple.get() * 1.8 }],
  }));

  return (
    <Animated.View
      aria-hidden
      style={[StyleSheet.absoluteFill, { backgroundColor: colors.primary }, overlay]}
      className="items-center justify-center">
      <StatusBar style="light" />
      <Animated.View style={mark} className="items-center">
        <View style={{ width: SIZE, height: SIZE }}>
          <Animated.View
            style={[StyleSheet.absoluteFill, { borderColor: colors['primary-fixed'] }, ring]}
            className="rounded-full border-2"
          />
          <Svg width={SIZE} height={SIZE} viewBox="0 0 1024 1024">
            <AnimatedPath
              d={LOGO.m}
              animatedProps={stroke}
              stroke={colors['primary-fixed']}
              strokeWidth={LOGO.stroke}
              strokeDasharray={LOGO.length}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </Svg>
          <Animated.View style={[StyleSheet.absoluteFill, drop]}>
            <Svg width={SIZE} height={SIZE} viewBox="0 0 1024 1024">
              <Path d={LOGO.flame} fill={colors.action} />
            </Svg>
          </Animated.View>
        </View>
        <LaunchWordmark still={still} />
      </Animated.View>
    </Animated.View>
  );
}
