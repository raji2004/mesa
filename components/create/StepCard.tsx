import { Input } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { StepCardProps } from '@/types/create-types';
import { Pressable, View } from 'react-native';

export function StepCard({ index, step, ingredients, onChange }: StepCardProps) {
  const toggle = (item: string) =>
    onChange({
      ...step,
      ingredients: step.ingredients.includes(item)
        ? step.ingredients.filter((x) => x !== item)
        : [...step.ingredients, item],
    });

  return (
    <View className="gap-3">
      <View className="size-10 items-center justify-center rounded-full bg-primary shadow-lg shadow-black/20">
        <Text className="font-sans-bold text-lg text-primary-foreground">{index + 1}</Text>
      </View>
      <View className="gap-4 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-6">
        <Text variant="eyebrow" className="text-muted-foreground">
          Instructions
        </Text>
        <Textarea
          className="rounded-xl px-4 text-sm"
          aria-label={`Step ${index + 1} instructions`}
          placeholder="Describe the process for this step..."
          value={step.text}
          onChangeText={(text) => onChange({ ...step, text })}
        />
        <Text variant="eyebrow" className="text-muted-foreground">
          Duration
        </Text>
        <View className="justify-center">
          <Input
            size="sm"
            className="pl-11 text-sm"
            aria-label={`Step ${index + 1} duration`}
            placeholder="Minutes, e.g. 15"
            keyboardType="numeric"
            value={step.minutes}
            onChangeText={(minutes) => onChange({ ...step, minutes })}
          />
          <View pointerEvents="none" className="absolute left-4">
            <Symbol name="schedule" size={16} className="text-outline" />
          </View>
        </View>
        <View className="gap-3 border-t border-surface-container-highest pt-4">
          <Text variant="eyebrow" className="text-muted-foreground">
            Pinned Ingredients
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {ingredients.map(({ name: item }) => {
              const on = step.ingredients.includes(item);
              return (
                <Pressable
                  key={item}
                  role="checkbox"
                  aria-checked={on}
                  onPress={() => toggle(item)}
                  className={cn(
                    'flex-row items-center gap-1.5 rounded-full border px-3 py-1.5',
                    on ? 'border-primary bg-primary/10' : 'border-outline-variant'
                  )}>
                  <Text
                    className={cn(
                      'font-sans-medium text-xs',
                      on ? 'text-primary' : 'text-muted-foreground'
                    )}>
                    {item}
                  </Text>
                  {on ? <Symbol name="check" size={14} className="text-primary" /> : null}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}
