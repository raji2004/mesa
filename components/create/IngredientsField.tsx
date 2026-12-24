import { FieldError } from '@/components/layout/FieldError';
import { useValidator } from '@/hooks/use-validator';
import { describeIngredient } from '@/lib/ingredients';
import { ingredientSchema } from '@/lib/schemas/ingredient.schema';
import { FieldLabel } from '@/components/create/FieldLabel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useFormFields } from '@/hooks/use-form-fields';
import type { IngredientsFieldProps } from '@/types/create-types';
import { Pressable, View } from 'react-native';

const empty = { qty: '', unit: '', name: '' };
const field = 'bg-surface-container-lowest px-3 text-sm';

export function IngredientsField({ value, onChange }: IngredientsFieldProps) {
  const { form, setForm, setFormFields } = useFormFields(empty);
  const { errors, validate } = useValidator({ store: form, schema: ingredientSchema });
  const add = () => {
    if (!validate()) return;
    const { name, qty, unit } = ingredientSchema.parse(form);
    onChange([...value, { name, qty: qty || undefined, unit: unit || undefined }]);
    setForm(empty);
  };

  return (
    <View className="gap-4">
      <FieldLabel>Ingredients List</FieldLabel>
      <View className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-6">
        <View className="mb-2 flex-row gap-2">
          <Input
            size="sm"
            className={`w-24 ${field}`}
            aria-label="Quantity"
            placeholder="Qty"
            value={form.qty}
            onChangeText={(v) => setFormFields('qty', v)}
          />
          <Input
            size="sm"
            className={`flex-1 ${field}`}
            aria-label="Unit"
            placeholder="Unit (g, ml, cups)"
            value={form.unit}
            onChangeText={(v) => setFormFields('unit', v)}
          />
        </View>
        <View className="mb-4 flex-row gap-2">
          <Input
            size="sm"
            className={`flex-1 ${field}`}
            aria-label="Add ingredient"
            placeholder="Ingredient (e.g. Flour)"
            value={form.name}
            onChangeText={(v) => setFormFields('name', v)}
            onSubmitEditing={add}
          />
          <Button variant="container" onPress={add} className="h-auto rounded-lg px-6">
            <Text className="font-sans-semibold text-base text-on-primary-container">Add</Text>
          </Button>
        </View>
        <FieldError message={errors.name} />
        <View className="flex-row flex-wrap gap-2">
          {value.map(({ qty, unit, name }, i) => (
            <Pressable
              key={`${name}-${i}`}
              role="button"
              aria-label={`Remove ${name}`}
              onPress={() => onChange(value.filter((_, n) => n !== i))}
              className="flex-row items-center gap-2 rounded-full bg-surface-container-highest px-3 py-1.5">
              <Text className="text-sm">{describeIngredient({ qty, unit, name })}</Text>
              <Symbol name="close" size={12} />
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}
