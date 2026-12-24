import type { QueryKey } from '@tanstack/react-query';

export type MutationOptions = { invalidates?: QueryKey; onDone?: () => void };

export type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string; fields?: Record<string, string> };

export type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  /** Query string values; empty ones are left out. */
  query?: Record<string, string | number | undefined>;
};

export type Page<T> = { items: T[]; next_cursor?: string | null };

export type MediaItem = { type: 'image' | 'video'; url: string };

export type UploadPurpose = 'avatar' | 'recipe' | 'step' | 'remake';

export type UploadSignature = {
  upload_url: string;
  api_key: string;
  timestamp: string;
  folder: string;
  signature: string;
};

/** Local assets are numbers; the backend sends URLs. */
export type ImageRef = number | string;
