import type { MediaItem } from '@/types/api-types';

export type UserSummary = {
  id: string;
  display_name: string;
  avatar_url?: string | null;
  rank: string;
  followed_by_me?: boolean;
};

export type Me = UserSummary & {
  bio?: string | null;
  email: string;
  interests?: string[];
  total_xp: number;
  next_rank_xp?: number | null;
  recipe_count?: number;
  follower_count?: number;
  following_count?: number;
  remake_count?: number;
};

export type ProfileUpdate = { display_name?: string; bio?: string; avatar_url?: string };

export type Remake = {
  id: string;
  recipe: { id: string; title: string; cover: MediaItem | null };
  media_gallery: MediaItem[];
  rating: string;
};

export type Pantry = {
  id: string;
  name: string;
  recipe_count: number;
  cover_url: string | null;
  preselected: boolean;
};

export type ProfileTab = 'recipes' | 'remakes' | 'pantry';

export type ProfileCardProps = { profile: Me };

export type ProfileStatsProps = { stats: { label: string; value: string }[] };

export type ProfileRecipesProps = { profile: Me };
