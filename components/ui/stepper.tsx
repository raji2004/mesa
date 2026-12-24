import { IconButton } from '@/components/layout/IconButton';
import { Text } from '@/components/ui/text';
import { View } from 'react-native';

function Stepper({
  value,
  onChange,
  unit,
  min = 1,
  max = 99,
}: {
  value: number;
  onChange: (value: number) => void;
  unit: string;
  min?: number;
  max?: number;
}) {
  return (
    <View className="flex-row items-center justify-between rounded-xl bg-surface-container-low p-2">
      <IconButton
        name="remove"
        label={`Fewer ${unit}`}
        className="bg-surface-container-lowest shadow-sm shadow-black/10"
        iconClassName="text-primary"
        onPress={() => onChange(Math.max(min, value - 1))}
      />
      <View aria-live="polite" className="flex-row items-center gap-2">
        <Text className="font-serif-bold text-2xl text-primary">{value}</Text>
        <Text variant="eyebrowLg" className="text-muted-foreground">
          {unit}
        </Text>
      </View>
      <IconButton
        name="add"
        label={`More ${unit}`}
        className="bg-primary shadow-sm shadow-black/10"
        iconClassName="text-primary-foreground"
        onPress={() => onChange(Math.min(max, value + 1))}
      />
    </View>
  );
}

export { Stepper };
