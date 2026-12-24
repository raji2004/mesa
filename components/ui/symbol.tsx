import { SYMBOLS } from '@/components/ui/symbols';
import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { cssInterop } from 'nativewind';
import * as React from 'react';
import { type ColorValue, type StyleProp, type TextStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

type Base = keyof typeof SYMBOLS;
/** `restaurant_menu` is the legacy ligature for the `local_dining` glyph. */
type SymbolName = Exclude<Base, `${string}-fill`> | 'restaurant_menu';

function Glyph({
  d,
  size,
  style,
}: {
  d: string;
  size: number;
  style?: StyleProp<TextStyle>;
  className?: string;
}) {
  const color = (style as { color?: ColorValue } | undefined)?.color ?? '#1a1c1c';
  return (
    <Svg width={size} height={size} viewBox="0 -960 960 960">
      <Path d={d} fill={color} />
    </Svg>
  );
}

cssInterop(Glyph, { className: 'style' });

/** Material Symbols icon, same names as in the design. */
function Symbol({
  name,
  size = 24,
  fill = false,
  className,
}: {
  name: SymbolName;
  size?: number;
  fill?: boolean;
  className?: string;
}) {
  const textClass = React.useContext(TextClassContext);
  const base = name === 'restaurant_menu' ? 'local_dining' : name;
  const filled = `${base}-fill`;
  const key = (fill && filled in SYMBOLS ? filled : base) as Base;
  // Only the color part of the surrounding text classes applies to an icon.
  return (
    <Glyph d={SYMBOLS[key]} size={size} className={cn('text-foreground', textClass, className)} />
  );
}

export { Symbol };
export type { SymbolName };
