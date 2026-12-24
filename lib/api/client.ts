import { mockRequest } from '@/lib/api/mock-server';
import { getTokens, setTokens } from '@/lib/api/session';
import type { ApiResult, RequestOptions } from '@/types/api-types';
import type { Tokens } from '@/types/auth-types';
import axios, { type AxiosResponse } from 'axios';
import { z } from 'zod';

const baseURL = process.env.EXPO_PUBLIC_API_URL;

const errorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    fields: z.record(z.string(), z.string()).nullish(),
  }),
});

// Error statuses carry a readable body, so they are not thrown.
// eslint-disable-next-line import/no-named-as-default-member -- axios' documented usage
const http = axios.create({ baseURL, timeout: 15000, validateStatus: () => true });

function unwrap<T>({ data, status }: AxiosResponse): ApiResult<T> {
  if (status >= 200 && status < 300) return { success: true, data: (data || null) as T };
  const parsed = errorSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: `Unexpected response (${status})` };
  const { code, message, fields } = parsed.data.error;
  const details = Object.entries(fields ?? {}).map(([field, reason]) => `${field}: ${reason}`);
  const error = [message, ...details].join('\n');
  return { success: false, error, code, fields: fields ?? undefined };
}

async function renewTokens(refreshToken: string) {
  const response = await http.post('/auth/refresh', { refresh_token: refreshToken });
  const result = unwrap<Tokens>(response);
  if (result.success) await setTokens(result.data);
  // A server fault leaves the session alone; only a rejected token ends it.
  else if (response.status === 401 || response.status === 403) await setTokens(null);
  return result.success;
}

// A refresh token works once, so requests failing together must share one refresh.
let refreshing: Promise<boolean> | null = null;

/** The one way to reach the backend. */
export async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<ApiResult<T>> {
  // Messaging is not in the V1 backend, so it stays on sample data.
  if (path.startsWith('/chats')) return mockRequest(path, options) as Promise<ApiResult<T>>;
  if (!baseURL) return { success: false, error: 'EXPO_PUBLIC_API_URL is not set' };

  const send = (token?: string) =>
    http.request({
      url: path,
      method: options.method ?? 'GET',
      data: options.body,
      params: options.query,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

  const used = (await getTokens())?.access_token;
  let response = await send(used);

  // A 401 from /auth/ is a wrong password or a dead token, not an expired session.
  if (response.status === 401 && used && !path.startsWith('/auth/')) {
    let current = await getTokens();
    // Skip the refresh if another request already replaced the token we sent.
    if (current?.access_token === used) {
      refreshing ??= renewTokens(current.refresh_token).finally(() => {
        refreshing = null;
      });
      await refreshing;
      current = await getTokens();
    }
    if (current && current.access_token !== used) response = await send(current.access_token);
  }

  const result = unwrap<T>(response);
  if (!result.success && result.code === 'account_suspended') await setTokens(null);
  return result;
}
