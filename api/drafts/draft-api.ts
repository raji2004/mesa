import { request } from '@/lib/api/client';
import type { Draft, DraftPayload, DraftSummary } from '@/types/draft-types';

export function getDrafts() {
  return request<DraftSummary[]>('/drafts');
}

export function getDraft(id: string) {
  return request<Draft>(`/drafts/${id}`);
}

export function createDraft(payload: DraftPayload) {
  return request<Draft>('/drafts', { method: 'POST', body: { payload } });
}

export function updateDraft(id: string, payload: DraftPayload) {
  return request<Draft>(`/drafts/${id}`, { method: 'PUT', body: { payload } });
}

export function deleteDraft(id: string) {
  return request<null>(`/drafts/${id}`, { method: 'DELETE' });
}
