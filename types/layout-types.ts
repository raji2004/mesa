import type { SymbolName } from '@/components/ui/symbol';
import type { ImageRef } from '@/types/api-types';
import type { ReactNode } from 'react';

export type BottomNavProps = {
  variant: NavVariant;
  active: TabName;
  onSelect: (tab: TabName) => void;
};

export type BrandHeaderProps = {
  icon?: SymbolName | null;
  className?: string;
  titleClassName?: string;
  iconClassName?: string;
  right?: ReactNode;
};

export type IconButtonProps = {
  name: SymbolName;
  label: string;
  size?: number;
  fill?: boolean;
  className?: string;
  iconClassName?: string;
  onPress?: () => void;
};

export type TopBarProps = {
  title: string;
  right?: ReactNode;
  /** The design styles the header differently per screen. */
  variant?: 'default' | 'centered' | 'profile';
  /** Defaults to going back. */
  onBack?: () => void;
};

export type QueryStateProps = { error?: string; isPending: boolean; empty?: string };

export type SectionHeaderProps = { title: string; aside?: ReactNode };

export type UserAvatarProps = {
  name: string;
  source?: ImageRef;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  online?: boolean;
};

export type FoodImageProps = {
  source?: ImageRef;
  alt: string;
  className?: string;
};

export type RatingBadgeProps = {
  rating: number;
  variant?: 'highlight' | 'light';
  className?: string;
};

export type TabName = 'explore' | 'plan' | 'create' | 'chat' | 'profile';

export type TabGroup = { tabs: TabName[]; className?: string };

/** The design styles the bar differently per screen. */
export type NavVariant = 'pill' | 'chat' | 'profile' | 'create' | 'market';

export type EmptyStateProps = { message: string };

export type FieldErrorProps = { message?: string };

export type KeyboardAvoiderProps = { children: ReactNode };
