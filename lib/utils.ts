import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'headline', 'title', 'subtitle', 'overline'],
      font: [
        'sans-medium',
        'sans-semibold',
        'sans-bold',
        'serif-bold',
        'serif-italic',
        'serif-bold-italic',
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
