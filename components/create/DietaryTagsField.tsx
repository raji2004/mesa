import { ActiveTags } from '@/components/create/ActiveTags';
import { QuickTag } from '@/components/create/QuickTag';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { dietaryOptions } from '@/lib/options/recipe.options';
import type { ListFieldProps } from '@/types/create-types';
import { View } from 'react-native';

export function DietaryTagsField({ value, onChange }: ListFieldProps) {
  const toggle = (tag: string) =>
    onChange(value.includes(tag) ? value.filter((x) => x !== tag) : [...value, tag]);

  return (
    <View className="gap-6">
      <View className="gap-4">
        <View className="flex-row items-center justify-between">
          <Text variant="eyebrowLg" className="text-muted-foreground">
            Dietary Quick Tags
          </Text>
          <Symbol name="check_box" size={18} className="text-brown" />
        </View>
        <View className="flex-row flex-wrap gap-2">
          {dietaryOptions.map((option) => (
            <QuickTag
              key={option.value}
              label={option.label}
              on={value.includes(option.value)}
              onPress={() => toggle(option.value)}
            />
          ))}
        </View>
      </View>
      <ActiveTags
        title="Dietary Labels"
        tags={value}
        icon="verified"
        summary={`Selected: ${value.length}`}
        onRemove={toggle}
      />
    </View>
  );
}
