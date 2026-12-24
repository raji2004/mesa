import * as data from '@/lib/api/mock-data';
import type { ApiResult, RequestOptions } from '@/types/api-types';

// Sample messaging backend: chat is deferred to V2, so the API has no endpoints for it.
let messages = [...data.MESSAGES];
let nextId = 100;

const ok = (value: unknown): ApiResult<unknown> => ({ success: true, data: value });
const fail = (error: string): ApiResult<unknown> => ({ success: false, error });

function thread(id: string) {
  const conversation = data.CONVERSATIONS.find((c) => c.id === id);
  if (!conversation) return fail('Conversation not found');
  // The design only has a conversation with the first contact.
  return ok({ conversation, messages: id === '1' ? messages : [] });
}

export async function mockRequest(
  path: string,
  { method = 'GET', body, query }: RequestOptions
): Promise<ApiResult<unknown>> {
  const [, id] = path.split('/').filter(Boolean);
  const q = String(query?.q ?? '').toLowerCase();

  if (!id) return ok(data.CONVERSATIONS.filter((c) => c.name.toLowerCase().includes(q)));
  if (method === 'POST') {
    const { text = '' } = (body ?? {}) as { text?: string };
    messages = [...messages, { id: String(nextId++), from: 'me', texts: [{ text }] }];
  }
  return thread(id);
}
