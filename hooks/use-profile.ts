import { getPantries } from '@/api/pantries/pantry-api';
import {
  getMe,
  getUserRecipes,
  getUserRemakes,
  setInterests,
  updateMe,
} from '@/api/users/profile-api';
import { useApiList, useApiMutation, useApiQuery } from '@/hooks/use-api';
import type { ProfileSetupValues } from '@/lib/schemas/profile-setup.schema';

export const useMe = () => useApiQuery(['profile'], getMe);

export const useUserRecipes = (id: string) =>
  useApiList(['recipes', 'user', id], (cursor) => getUserRecipes(id, cursor));

export const useUserRemakes = (id: string) =>
  useApiList(['remakes', id], (cursor) => getUserRemakes(id, cursor));

export const usePantries = () => useApiQuery(['pantries'], getPantries);

export const useSaveProfile = (onDone: () => void) =>
  useApiMutation(
    async ({ name, bio, interests, avatarUrl }: ProfileSetupValues) => {
      const result = await updateMe({ display_name: name.trim(), bio, avatar_url: avatarUrl });
      return result.success ? setInterests(interests) : result;
    },
    { invalidates: ['profile'], onDone }
  );
