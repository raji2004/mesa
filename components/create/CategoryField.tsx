import { FieldLabel } from '@/components/create/FieldLabel';
import { QuickTag } from '@/components/create/QuickTag';
import { categoryOptions } from '@/lib/options/recipe.options';
import type { CategoryFieldProps } from '@/types/create-types';
import { View } from 'react-native';

export function CategoryField({ value, onChange }: CategoryFieldProps) {
  return (
    <View className="gap-4">
      <FieldLabel>Category</FieldLabel>
      <View className="flex-row flex-wrap gap-2">
        {categoryOptions.map((option) => (
          <QuickTag
            key={option.value}
            label={option.label}
            on={value === option.value}
            onPress={() => onChange(option.value)}
          />
        ))}
      </View>
    </View>
  );
}
