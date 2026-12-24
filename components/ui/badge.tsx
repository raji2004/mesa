import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { Slot } from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { View } from 'react-native';

const badgeVariants = cva(
  'shrink-0 flex-row items-center justify-center gap-1 self-start rounded-full',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        soft: 'bg-primary-soft',
        highlight: 'bg-highlight',
        secondary: 'bg-secondary',
        outline: 'border border-border bg-card',
        destructive: 'bg-destructive',
      },
      size: { default: 'px-2.5 py-1', lg: 'px-3.5 py-1.5' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

const badgeTextVariants = cva('font-sans-bold text-xs', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      soft: 'text-primary-soft-foreground',
      highlight: 'text-highlight-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-primary',
      destructive: 'text-destructive-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
});

type BadgeProps = React.ComponentProps<typeof View> &
  React.RefAttributes<View> & {
    asChild?: boolean;
  } & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, size, asChild, ...props }: BadgeProps) {
  const Component = asChild ? Slot : View;
  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant })}>
      <Component className={cn(badgeVariants({ variant, size }), className)} {...props} />
    </TextClassContext.Provider>
  );
}

export { Badge, badgeTextVariants, badgeVariants };
export type { BadgeProps };
