import { IMAGES } from '@/lib/images';
import type { Conversation, MessageGroup } from '@/types/chat-types';

export const CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'Elena Rossi',
    title: 'Executive Chef',
    headerImage: IMAGES.elenaHeader,
    image: IMAGES.elena,
    preview: 'That Salmon recipe looks amazing! Did you use the dill?',
    time: '2m',
    online: true,
    unread: true,
  },
  {
    id: '2',
    name: 'Marco V.',
    image: IMAGES.marco,
    preview: "Let's plan the harvest dinner for next Sunday.",
    time: '1h',
  },
  {
    id: '3',
    name: 'Sophie Chen',
    image: IMAGES.sophie,
    preview: 'Sent a photo',
    time: '4h',
    online: true,
    unread: true,
  },
  {
    id: '4',
    name: 'David Miller',
    image: IMAGES.david,
    preview: 'The wine pairing was absolutely perfect, thanks!',
    time: 'Yesterday',
  },
  {
    id: '5',
    name: 'Amara Okafor',
    image: IMAGES.amara,
    preview: 'Can you share the contact for that spice merchant?',
    time: '2d',
  },
];

export const MESSAGES: MessageGroup[] = [
  {
    id: 'm1',
    from: 'them',
    avatar: IMAGES.elenaMessage,
    texts: [
      {
        text: 'Hey! I just finished perfecting that wild mushroom risotto recipe we talked about.',
        corner: 'bottom',
      },
      {
        text: 'The trick is the porcini dust at the very end. It adds an incredible depth.',
        corner: 'top',
      },
    ],
  },
  {
    id: 'm2',
    from: 'me',
    texts: [
      {
        text: "That sounds incredible. I've been struggling to get that earthy balance right.",
        corner: 'bottom',
      },
    ],
    status: 'Read 10:42 AM',
  },
  {
    id: 'm3',
    from: 'them',
    avatar: IMAGES.elenaShare,
    recipe: { id: 'shared', title: 'Forest Floor Risotto', rating: 4.9, image: IMAGES.risotto },
  },
  {
    id: 'm4',
    from: 'them',
    texts: [
      { text: 'Try it tonight! Let me know if the consistency works for you.', corner: 'round' },
    ],
  },
  {
    id: 'm5',
    from: 'me',
    texts: [
      {
        text: "Will do! I'm heading to the market now for some fresh chanterelles.",
        corner: 'bottom',
      },
      { text: 'Can I use veg stock instead of chicken?', corner: 'top' },
    ],
  },
];
