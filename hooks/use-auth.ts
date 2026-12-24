import {
  forgotPassword,
  logIn,
  register,
  logOut as revoke,
  resetPassword,
} from '@/api/auth/auth-api';
import { useApiMutation } from '@/hooks/use-api';
import { getTokens, setTokens } from '@/lib/api/session';
import { queryClient } from '@/lib/query-client';
import type { ApiResult } from '@/types/api-types';
import type { Credentials, PasswordReset, Session } from '@/types/auth-types';

function useSession(call: (body: Credentials) => Promise<ApiResult<Session>>, onDone: () => void) {
  return useApiMutation(
    async (body: Credentials) => {
      const result = await call(body);
      if (result.success) {
        queryClient.clear();
        await setTokens(result.data);
      }
      return result;
    },
    { onDone }
  );
}

export const useLogIn = (onDone: () => void) => useSession(logIn, onDone);

export const useRegister = (onDone: () => void) => useSession(register, onDone);

export const useForgotPassword = () => useApiMutation(forgotPassword);

export const useResetPassword = () =>
  useApiMutation(async (body: PasswordReset) => {
    const result = await resetPassword(body);
    // The server ends every session, so this device's is dead too.
    if (result.success) {
      await setTokens(null);
      queryClient.clear();
    }
    return result;
  });

export async function logOut() {
  const tokens = await getTokens();
  // Signing out on this device must work even if the server can't be reached.
  if (tokens) await revoke(tokens.refresh_token).catch(() => null);
  await setTokens(null);
  queryClient.clear();
}
