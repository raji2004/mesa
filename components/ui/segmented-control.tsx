import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { Option } from '@/types/options';
import { Pressable, View } from 'react-native';

function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View role="radiogroup" className="flex-row rounded-full bg-surface-container-low p-1.5">
      {options.map(({ label, value: option }) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            role="radio"
            aria-checked={selected}
            onPress={() => onChange(option)}
            className={cn(
              'h-11 flex-1 items-center justify-center rounded-full',
              selected && 'bg-primary'
            )}>
            <Text
              className={cn(
                'font-sans-semibold text-sm',
                selected ? 'text-primary-foreground' : 'text-muted-foreground'
              )}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export { SegmentedControl };
