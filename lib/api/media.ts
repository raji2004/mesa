import { signUpload } from '@/api/media/media-api';
import type { ApiResult, MediaItem, UploadPurpose } from '@/types/api-types';
import axios from 'axios';
import type { ImagePickerAsset } from 'expo-image-picker';
import { z } from 'zod';

const uploadedSchema = z.object({ secure_url: z.string() });

/** Sends a picked photo straight to Cloudinary; the API only ever sees the URL. */
export async function uploadPhoto(
  asset: ImagePickerAsset,
  purpose: UploadPurpose
): Promise<ApiResult<MediaItem>> {
  const signed = await signUpload(purpose);
  if (!signed.success) return signed;
  const { upload_url, ...fields } = signed.data;
  // Dev only: shows which Cloudinary cloud the backend signed for (URL only, no keys).
  if (__DEV__) console.log('[upload] upload_url =', upload_url, 'folder =', fields.folder);

  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, value));
  // React Native's FormData takes a file as { uri, name, type }.
  form.append('file', {
    uri: asset.uri,
    name: asset.fileName ?? 'photo.jpg',
    type: asset.mimeType ?? 'image/jpeg',
  } as unknown as Blob);

  const { data, status } = await axios.post(upload_url, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    validateStatus: () => true,
  });
  const uploaded = uploadedSchema.safeParse(data);
  return uploaded.success
    ? { success: true, data: { type: 'image', url: uploaded.data.secure_url } }
    : { success: false, error: data?.error?.message ?? `Upload failed (${status})` };
}
