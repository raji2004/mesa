import type { ChatComposerProps } from '@/types/chat-types';
import { IconButton } from '@/components/layout/IconButton';
import { Input } from '@/components/ui/input';
import { FieldError } from '@/components/layout/FieldError';
import { useSendMessage } from '@/hooks/use-chat';
import { useFormFields } from '@/hooks/use-form-fields';
import { useValidator } from '@/hooks/use-validator';
import { messageSchema } from '@/lib/schemas/message.schema';
import { View } from 'react-native';

export function ChatComposer({ chatId }: ChatComposerProps) {
  const { form, setFormFields } = useFormFields({ text: '' });
  const { validate } = useValidator({ store: form, schema: messageSchema });
  const message = useSendMessage(chatId, () => setFormFields('text', ''));
  const send = () => {
    if (!validate() || message.isPending) return;
    message.submit(form.text.trim());
  };
  return (
    <View>
      <FieldError message={message.error} />
      <View className="flex-row items-center gap-3 rounded-t-[48px] bg-background px-4 pb-2 pt-4 shadow-2xl shadow-black/10">
        <IconButton
          name="photo_camera"
          label="Take photo"
          className="h-12 w-12 bg-surface-container-high"
          iconClassName="text-primary-container"
        />
        <View className="flex-1 justify-center">
          <Input
            className="rounded-full pr-24"
            aria-label="Message"
            placeholder="Message..."
            value={form.text}
            onChangeText={(v) => setFormFields('text', v)}
            onSubmitEditing={send}
            returnKeyType="send"
          />
          <View className="absolute right-2 flex-row">
            <IconButton name="mic" label="Record voice message" iconClassName="text-stone-500" />
            <IconButton name="image" label="Attach image" iconClassName="text-stone-500" />
          </View>
        </View>
        <IconButton
          name="send"
          fill
          label="Send"
          className="h-12 w-12 bg-primary shadow-lg shadow-black/20"
          iconClassName="text-primary-foreground"
          onPress={send}
        />
      </View>
    </View>
  );
}
