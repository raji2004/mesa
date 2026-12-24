import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { useFormFields } from '@/hooks/use-form-fields';
import { useAddComment } from '@/hooks/use-recipes';
import { useValidator } from '@/hooks/use-validator';
import { commentSchema } from '@/lib/schemas/comment.schema';
import type { CommentFormProps } from '@/types/recipe-types';
import { View } from 'react-native';

export function CommentForm({ recipeId }: CommentFormProps) {
  const { form, setFormFields } = useFormFields({ text: '' });
  const { errors, validate } = useValidator({ store: form, schema: commentSchema });
  const comment = useAddComment(recipeId, () => setFormFields('text', ''));
  const onSubmit = () => {
    if (!validate() || comment.isPending) return;
    comment.submit(form.text.trim());
  };

  return (
    <View className="gap-1 border-t border-border px-4 py-2">
      <FieldError message={errors.text ?? comment.error} />
      <View className="flex-row items-center gap-2">
        <Input
          className="flex-1"
          aria-label="Add a comment..."
          placeholder="Add a comment..."
          value={form.text}
          onChangeText={(v) => setFormFields('text', v)}
          onSubmitEditing={onSubmit}
          returnKeyType="done"
        />
        <Button variant="container" size="icon" aria-label="Add" onPress={onSubmit}>
          <Symbol name="add" size={20} />
        </Button>
      </View>
    </View>
  );
}
