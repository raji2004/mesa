import type { RecipeInput } from '@/types/recipe-types';

export type DraftSummary = {
  id: string;
  title: string;
  completion_pct: number;
  cover_url: string | null;
  updated_at: string;
};

/** The studio form in the shape of a recipe, with anything not filled in yet left out. */
export type DraftPayload = Partial<RecipeInput>;

export type Draft = DraftSummary & { payload: DraftPayload };

export type DraftSave = { id?: string; payload: DraftPayload };

export type DraftRowProps = {
  draft: DraftSummary;
  onOpen: () => void;
  onDelete: () => void;
};
