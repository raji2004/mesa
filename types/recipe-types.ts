import type { ImageRef, MediaItem } from '@/types/api-types';
import type { UserSummary } from '@/types/profile-types';

export type Difficulty = 'Easy' | 'Intermediate' | 'Advanced';

export type RecipeSummary = {
  id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  prep_time_minutes: number;
  servings: number;
  cover: MediaItem | null;
  /** A decimal sent as text; meaningless while review_count is 0. */
  mesa_score: string;
  review_count: number;
  like_count: number;
  comment_count: number;
  liked_by_me?: boolean;
  saved_by_me?: boolean;
  author: UserSummary;
};

export type Ingredient = { name: string; qty?: string | null; unit?: string | null };

export type Step = {
  order?: number | null;
  text: string;
  ingredients?: string[];
  duration_seconds?: number | null;
  chefs_tip?: string | null;
};

export type Nutrition = { note?: string | null; labels?: string[] };

export type RecipeDetail = RecipeSummary & {
  description: string | null;
  media_gallery: MediaItem[];
  ingredients: Ingredient[];
  instructions: Step[];
  tags: string[];
  share_url: string;
};

export type RecipeInput = {
  title: string;
  category: string;
  nationality?: string;
  difficulty: Difficulty;
  servings: number;
  prep_time_minutes: number;
  media_gallery: MediaItem[];
  ingredients: Ingredient[];
  instructions: Step[];
  nutrition?: Nutrition;
  tags: string[];
};

export type TagContext = {
  title: string;
  category?: string;
  nationality?: string;
  ingredients?: string[];
  existing_tags?: string[];
};

export type SearchResult = {
  recipes?: RecipeSummary[];
  chefs?: UserSummary[];
  next_cursor?: string | null;
};

export type Comment = {
  id: string;
  body: string;
  author: UserSummary;
  created_at: string;
};

export type RecipeCardProps = { recipe: RecipeSummary };

export type RecipeTileProps = {
  title: string;
  rating?: number;
  caption: string;
  image?: ImageRef;
  onPress?: () => void;
};

export type StatRowProps = { stats: { label: string; value: string }[] };

export type CommentRowProps = { comment: Comment };

export type CommentFormProps = { recipeId: string };

export type RecipeMethodProps = { recipe: RecipeDetail };

export type ChefRowProps = { chef: UserSummary };
