import type { ImageRef } from '@/types/api-types';

export type Conversation = {
  id: string;
  name: string;
  title?: string;
  preview: string;
  time: string;
  online?: boolean;
  unread?: boolean;
  image?: ImageRef;
  headerImage?: ImageRef;
};

export type SharedRecipe = { id: string; title: string; rating: number; image?: ImageRef };

/** Messages sent in a row by one side. */
export type MessageGroup = {
  id: string;
  from: 'me' | 'them';
  avatar?: ImageRef;
  texts?: { text: string; corner?: 'top' | 'bottom' | 'round' }[];
  recipe?: SharedRecipe;
  status?: string;
};

export type Thread = { conversation: Conversation; messages: MessageGroup[] };

export type ChatComposerProps = { chatId: string };

export type ConversationRowProps = { chat: Conversation; onPress?: () => void };

export type MessageBubbleProps = {
  from: 'me' | 'them';
  text: string;
  className?: string;
};

export type SharedRecipeCardProps = {
  title: string;
  author: string;
  rating: number;
  image?: ImageRef;
  onView?: () => void;
};

export type ThreadHeaderProps = { conversation?: Conversation };

export type MessageGroupViewProps = { group: MessageGroup; conversation: Conversation };
