import { request } from '@/lib/api/client';
import type { UploadPurpose, UploadSignature } from '@/types/api-types';

export function signUpload(purpose: UploadPurpose) {
  return request<UploadSignature>('/media/sign', {
    method: 'POST',
    body: { purpose, resource_type: 'image' },
  });
}
