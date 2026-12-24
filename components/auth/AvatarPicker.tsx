import { FieldError } from '@/components/layout/FieldError';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useUpload } from '@/hooks/use-upload';
import type { AvatarPickerProps } from '@/types/auth-types';
import { Pressable, View } from 'react-native';

export function AvatarPicker({ name, value, onChange }: AvatarPickerProps) {
  const upload = useUpload('avatar', ([photo]) => onChange(photo.url));

  return (
    <View className="mb-16 items-center gap-2">
      <Pressable
        role="button"
        aria-label="Upload photo"
        onPress={() => {
          if (!upload.isPending) upload.submit(1);
        }}>
        <View className="size-48 items-center justify-center gap-2 rounded-full bg-surface-container-high shadow-xl shadow-black/10">
          {value ? (
            <UserAvatar name={name} source={value} size="2xl" />
          ) : (
            <>
              <Symbol name="photo_camera" fill size={48} className="text-primary-container" />
              <Text variant="eyebrowLg" className="text-primary-container">
                {upload.isPending ? 'Uploading…' : 'Upload Photo'}
              </Text>
            </>
          )}
        </View>
        <View className="absolute -right-2 bottom-4 size-12 items-center justify-center rounded-full bg-brown shadow-lg shadow-black/20">
          <Symbol name="edit" size={20} className="text-white" />
        </View>
      </Pressable>
      <FieldError message={upload.error} />
    </View>
  );
}
