import { plural } from '@/lib/plural';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { StatRow } from '@/components/recipes/StatRow';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import type { Ingredient, RecipeMethodProps } from '@/types/recipe-types';
import { router } from 'expo-router';
import * as React from 'react';
import { View } from 'react-native';

const describe = ({ qty, unit, name }: Ingredient) => [qty, unit, name].filter(Boolean).join(' ');

export function RecipeMethod({ recipe }: RecipeMethodProps) {
  const [ready, setReady] = React.useState<number[]>([]);
  const { id, description, ingredients, instructions, comment_count: comments } = recipe;

  return (
    <>
      {description ? <Text variant="lead">{description}</Text> : null}
      <StatRow
        stats={[
          { label: 'Minutes', value: String(recipe.prep_time_minutes) },
          { label: 'Difficulty', value: recipe.difficulty },
          { label: 'Servings', value: String(recipe.servings) },
        ]}
      />
      <View className="gap-1">
        <SectionHeader title="Ingredients" aside={`${ready.length}/${ingredients.length} ready`} />
        {ingredients.map((item, i) => (
          <View key={i} className="flex-row items-center gap-3 py-2">
            <Checkbox
              checked={ready.includes(i)}
              aria-label={describe(item)}
              onCheckedChange={(on) => setReady((r) => (on ? [...r, i] : r.filter((x) => x !== i)))}
            />
            <Text className="flex-1">{describe(item)}</Text>
          </View>
        ))}
      </View>
      <View className="gap-3">
        <SectionHeader title="Method" />
        {instructions.map((step, i) => (
          <View key={i} className="flex-row gap-3">
            <View className="size-8 items-center justify-center rounded-full bg-primary-soft">
              <Text className="font-sans-bold text-sm text-primary-soft-foreground">{i + 1}</Text>
            </View>
            <View className="flex-1 gap-1">
              <Text className="leading-6">{step.text}</Text>
              {step.duration_seconds ? (
                <Text variant="caption">{Math.round(step.duration_seconds / 60)} min</Text>
              ) : null}
              {step.chefs_tip ? <Text variant="muted">Tip: {step.chefs_tip}</Text> : null}
            </View>
          </View>
        ))}
      </View>
      <Button
        variant="outline"
        onPress={() => router.push({ pathname: '/comments/[id]', params: { id } })}>
        <Symbol name="forum" size={18} />
        <Text>View all {plural(comments, 'comment')}</Text>
      </Button>
    </>
  );
}
