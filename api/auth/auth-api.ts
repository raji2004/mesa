import { request } from '@/lib/api/client';
import type { Credentials, Session } from '@/types/auth-types';

export function logIn(body: Credentials) {
  return request<Session>('/auth/login', { method: 'POST', body });
}

export function register(body: Credentials) {
  return request<Session>('/auth/register', { method: 'POST', body });
}

export function logOut(refreshToken: string) {
  return request<null>('/auth/logout', { method: 'POST', body: { refresh_token: refreshToken } });
}

export function forgotPassword(email: string) {
  return request<null>('/auth/password/forgot', { method: 'POST', body: { email } });
}
