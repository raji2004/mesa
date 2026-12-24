import { request } from '@/lib/api/client';
import type { Conversation, Thread } from '@/types/chat-types';

export function getConversations(q = '') {
  return request<Conversation[]>('/chats', { query: { q } });
}

export function getThread(id: string) {
  return request<Thread>(`/chats/${id}`);
}

export function sendMessage(id: string, text: string) {
  return request<Thread>(`/chats/${id}/messages`, { method: 'POST', body: { text } });
}
