import { useApiMutation } from '@/hooks/use-api';
import { uploadPhoto } from '@/lib/api/media';
import type { ApiResult, MediaItem, UploadPurpose } from '@/types/api-types';
import * as ImagePicker from 'expo-image-picker';

/** Opens the photo library, uploads what was picked and hands the URLs to `onDone`. */
export function useUpload(purpose: UploadPurpose, onDone: (media: MediaItem[]) => void) {
  return useApiMutation(async (limit: number): Promise<ApiResult<MediaItem[]>> => {
    const picked = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: limit > 1,
      selectionLimit: limit,
      quality: 0.8,
    });
    const media: MediaItem[] = [];
    for (const asset of picked.assets ?? []) {
      const result = await uploadPhoto(asset, purpose);
      if (!result.success) return result;
      media.push(result.data);
    }
    if (media.length) onDone(media);
    return { success: true, data: media };
  });
}
