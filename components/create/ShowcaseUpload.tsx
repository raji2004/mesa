import { FieldLabel } from '@/components/create/FieldLabel';
import { UploadZone } from '@/components/create/UploadZone';
import { FieldError } from '@/components/layout/FieldError';
import { useUpload } from '@/hooks/use-upload';
import { coverUrl, IMAGES } from '@/lib/images';
import { MAX_PHOTOS } from '@/lib/schemas/recipe.schema';
import type { PhotosFieldProps } from '@/types/create-types';
import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

export function ShowcaseUpload({ value, onChange }: PhotosFieldProps) {
  const upload = useUpload('recipe', (media) => onChange([...value, ...media]));
  const onBrowse = () => {
    const room = MAX_PHOTOS - value.length;
    if (room > 0 && !upload.isPending) upload.submit(room);
  };

  return (
    <View className="gap-4">
      <FieldLabel>Main Recipe Showcase</FieldLabel>
      <UploadZone
        title="Upload Main Photos"
        hint={upload.isPending ? 'Uploading…' : 'Select multiple high-res shots'}
        backdrop={IMAGES.uploadBackdrop}
        onBrowse={onBrowse}
      />
      <FieldError message={upload.error} />
      <View className="flex-row flex-wrap gap-3 py-2">
        {value.map((photo) => (
          <Pressable
            key={photo.url}
            role="button"
            aria-label="Remove photo"
            onPress={() => onChange(value.filter((p) => p.url !== photo.url))}>
            <Image
              source={coverUrl(photo, 200)}
              style={{ width: 80, height: 80, borderRadius: 24 }}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
