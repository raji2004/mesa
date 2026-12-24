import { FieldError } from '@/components/layout/FieldError';
import { IconButton } from '@/components/layout/IconButton';
import { Input } from '@/components/ui/input';
import { useFormFields } from '@/hooks/use-form-fields';
import { useAddItem } from '@/hooks/use-market';
import { useValidator } from '@/hooks/use-validator';
import { marketItemSchema } from '@/lib/schemas/market-item.schema';
import { View } from 'react-native';

export function AddItemField() {
  const { form, setFormFields } = useFormFields({ label: '' });
  const { errors, validate } = useValidator({ store: form, schema: marketItemSchema });
  const add = useAddItem(() => setFormFields('label', ''));
  const onSubmit = () => {
    if (!validate() || add.isPending) return;
    add.submit(form.label.trim());
  };

  return (
    <View className="gap-2">
      <View className="justify-center">
        <Input
          size="lg"
          className="rounded-2xl pr-20"
          aria-label="Add an item"
          placeholder="Add an item to your list..."
          value={form.label}
          onChangeText={(v) => setFormFields('label', v)}
          onSubmitEditing={onSubmit}
          returnKeyType="done"
        />
        <IconButton
          name="add"
          label="Add"
          size={20}
          className="absolute right-3 h-11 w-11 bg-primary-container shadow-lg shadow-black/15"
          iconClassName="text-white"
          onPress={onSubmit}
        />
      </View>
      <FieldError message={errors.label ?? add.error} />
    </View>
  );
}
