import { searchParams } from '@/lib/search-params';
import { useQueryState } from 'nuqs';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { DayPicker } from '@/components/planner/DayPicker';
import { IconButton } from '@/components/layout/IconButton';
import { MealSlot } from '@/components/planner/MealSlot';
import { Symbol } from '@/components/ui/symbol';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { QueryState } from '@/components/layout/QueryState';
import { FieldError } from '@/components/layout/FieldError';
import { useGenerateList } from '@/hooks/use-market';
import { usePlanWeek, useRemoveMeal } from '@/hooks/use-planner';
import type { PlanEntry, PlanSlot } from '@/types/planner-types';
import { formatRange, toDateParam, weekOf } from '@/lib/dates';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Plan() {
  const [offset, setOffset] = useQueryState('week', searchParams.week);
  const [day, setSelected] = useQueryState('day', searchParams.day);
  const selected = day ?? new Date().getDay();
  const anchor = new Date();
  anchor.setDate(anchor.getDate() + offset * 7);
  const days = weekOf(anchor);
  const date = toDateParam(days[selected]);
  const { data: week, error, isPending } = usePlanWeek(date);
  const plan = week?.days.find((d) => d.date === date);
  const removeMeal = useRemoveMeal();
  const generate = useGenerateList(() => router.push('/market-list'));
  const slots: [PlanSlot, PlanEntry[]][] = [
    ['Breakfast', plan?.breakfast ? [plan.breakfast] : []],
    ['Lunch', plan?.lunch ? [plan.lunch] : []],
    ['Dinner', plan?.dinner ? [plan.dinner] : []],
    ['Snack', plan?.snacks ?? []],
  ];

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <BrandHeader
        className="h-20 border-b border-outline-variant/10"
        titleClassName="text-3xl"
        right={
          <IconButton
            name="shopping_cart"
            label="Shopping list"
            iconClassName="text-muted-foreground"
            onPress={() => router.push('/market-list')}
          />
        }
      />
      <ScrollView contentContainerClassName="pb-6 pt-6">
        <View className="mb-4 flex-row items-end justify-between px-7">
          <View className="flex-1">
            <Text className="font-sans-bold text-[10px] uppercase tracking-[2px] text-primary">
              Weekly Cadence
            </Text>
            <Text className="mt-1 font-serif-bold text-4xl" numberOfLines={1} adjustsFontSizeToFit>
              {formatRange(days[0], days[6])}
            </Text>
          </View>
          <View className="flex-row gap-2">
            <IconButton
              name="chevron_left"
              label="Previous week"
              size={20}
              className="border border-outline-variant/20 bg-surface-container-low"
              onPress={() => setOffset(offset - 1)}
            />
            <IconButton
              name="chevron_right"
              label="Next week"
              size={20}
              className="border border-outline-variant/20 bg-surface-container-low"
              onPress={() => setOffset(offset + 1)}
            />
          </View>
        </View>
        <DayPicker days={days} value={selected} onChange={setSelected} />
        <View className="mt-6 gap-12 px-6">
          <QueryState error={error ?? removeMeal.error} isPending={isPending} />
          {plan
            ? slots.map(([slot, entries]) => (
                <MealSlot
                  key={slot}
                  label={slot}
                  entries={entries}
                  onAdd={() => router.push({ pathname: '/search', params: { date, slot } })}
                  onRemove={(entry) => removeMeal.submit({ date, slot, entry })}
                />
              ))
            : null}
        </View>
      </ScrollView>
      {/* Sits under the list so it never covers a meal. */}
      <View className="items-center px-6 py-3">
        <FieldError message={generate.error} />
        <Button
          disabled={generate.isPending}
          onPress={() => generate.submit(date)}
          className="h-auto w-full max-w-xs gap-3 py-4 shadow-2xl shadow-black/30 active:scale-95">
          <Symbol name="list_alt" className="text-white" />
          <Text className="tracking-wide text-white">Generate Shopping List</Text>
          <Symbol name="arrow_forward" className="text-white/50" />
        </Button>
      </View>
    </SafeAreaView>
  );
}
