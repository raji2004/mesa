import type { MediaItem } from '@/types/api-types';
// Images exported from the Stitch design.
export const IMAGES = {
  shakshuka: require('@/assets/images/design/welcome-1.png'),
  heirloom: require('@/assets/images/design/explore-1.png'),
  octopus: require('@/assets/images/design/explore-2.png'),
  ravioli: require('@/assets/images/design/explore-3.png'),
  parfait: require('@/assets/images/design/plan-1.png'),
  salmon: require('@/assets/images/design/plan-2.png'),
  julian: require('@/assets/images/design/profile-1.png'),
  scallops: require('@/assets/images/design/profile-2.png'),
  trufflePasta: require('@/assets/images/design/profile-3.png'),
  crudo: require('@/assets/images/design/profile-4.png'),
  harvest: require('@/assets/images/design/profile-5.png'),
  elena: require('@/assets/images/design/chat-1.png'),
  marco: require('@/assets/images/design/chat-2.png'),
  sophie: require('@/assets/images/design/chat-3.png'),
  david: require('@/assets/images/design/chat-4.png'),
  amara: require('@/assets/images/design/chat-5.png'),
  elenaHeader: require('@/assets/images/design/thread-1.png'),
  elenaMessage: require('@/assets/images/design/thread-2.png'),
  elenaShare: require('@/assets/images/design/thread-3.png'),
  risotto: require('@/assets/images/design/thread-4.png'),
  uploadBackdrop: require('@/assets/images/design/create-1.png'),
  uploadThumb1: require('@/assets/images/design/create-2.png'),
  uploadThumb2: require('@/assets/images/design/create-3.png'),
  market: require('@/assets/images/design/market-1.png'),
};

/** The cover photo at roughly the size it is shown, never the full original. */
export function coverUrl(media?: MediaItem | null, width = 800) {
  if (media?.type !== 'image') return undefined;
  return media.url.replace('/image/upload/', `/image/upload/w_${width},c_limit,f_auto,q_auto/`);
}
