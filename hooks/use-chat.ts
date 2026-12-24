import { getConversations, getThread, sendMessage } from '@/api/chat/chat-api';
import { useApiMutation, useApiQuery } from '@/hooks/use-api';

export const useConversations = (q: string) =>
  useApiQuery(['conversations', q], () => getConversations(q));

export const useThread = (id: string) => useApiQuery(['thread', id], () => getThread(id));

export const useSendMessage = (id: string, onDone: () => void) =>
  useApiMutation((text: string) => sendMessage(id, text), { invalidates: ['thread', id], onDone });
