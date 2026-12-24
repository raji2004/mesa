import type { ViewStyle } from 'react-native';

// For shadows that switch on and off. NativeWind crashes ("Couldn't find a LinkingContext
// context") when a shadow-* or scale-* class is added to an already mounted view.
const shadow = (y: number, radius: number, opacity: number): ViewStyle => ({
  shadowColor: '#000',
  shadowOffset: { width: 0, height: y },
  shadowRadius: radius,
  shadowOpacity: opacity,
  elevation: radius / 2,
});

export const SHADOWS = {
  sm: shadow(1, 2, 0.05),
  lg: shadow(8, 12, 0.18),
  bar: shadow(-6, 20, 0.08),
};
