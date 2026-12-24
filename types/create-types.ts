import type { InputProps } from '@/components/ui/input';
import type { SymbolName } from '@/components/ui/symbol';
import type { RecipeValues } from '@/lib/schemas/recipe.schema';
import type { TagContext } from '@/types/recipe-types';
import type { ImageRef, MediaItem } from '@/types/api-types';

export type UploadZoneProps = {
  title: string;
  hint: string;
  backdrop?: ImageRef;
  onBrowse?: () => void;
};

export type RecipeFormProps = {
  form: RecipeValues;
  setFormFields: <K extends keyof RecipeValues>(key: K, value: RecipeValues[K]) => void;
  errors: Partial<Record<keyof RecipeValues, string>>;
};

export type RecipeDetailsFormProps = RecipeFormProps & { onNext: () => void };

export type RecipeGuideProps = RecipeFormProps & {
  onBack: () => void;
  onPost: () => void;
  isPending: boolean;
  error?: string;
};

export type StepCardProps = {
  index: number;
  step: RecipeValues['steps'][number];
  ingredients: RecipeValues['ingredients'];
  onChange: (step: RecipeValues['steps'][number]) => void;
};

export type FieldLabelProps = { children: string };

export type IconInputProps = InputProps & { icon: SymbolName };

export type QuickTagProps = { label: string; on?: boolean; onPress: () => void };

export type ActiveTagsProps = {
  title: string;
  tags: string[];
  icon: SymbolName;
  summary: string;
  onRemove: (tag: string) => void;
};

export type ListFieldProps = { value: string[]; onChange: (value: string[]) => void };

export type TagsFieldProps = ListFieldProps & { context: TagContext };

export type CategoryFieldProps = { value: string; onChange: (value: string) => void };

export type PhotosFieldProps = { value: MediaItem[]; onChange: (value: MediaItem[]) => void };

export type IngredientsFieldProps = {
  value: RecipeValues['ingredients'];
  onChange: (value: RecipeValues['ingredients']) => void;
};
