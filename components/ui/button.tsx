import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Platform, Pressable } from 'react-native';

const buttonVariants = cva(
  cn(
    'group shrink-0 flex-row items-center justify-center gap-2 rounded-full active:scale-[0.98]',
    Platform.select({ web: 'outline-none focus-visible:ring-2 focus-visible:ring-ring' })
  ),
  {
    variants: {
      variant: {
        default: 'bg-primary shadow-md shadow-black/10 active:bg-primary/90',
        container: 'bg-primary-container shadow-md shadow-black/10 active:bg-primary-container/90',
        highlight: 'bg-highlight shadow-md shadow-black/10 active:bg-highlight/90',
        tonal: 'bg-primary-soft active:bg-primary-soft/80',
        secondary: 'bg-secondary active:bg-muted',
        outline: 'border border-border bg-card active:bg-accent',
        inverse: 'bg-foreground active:bg-foreground/90',
        ghost: 'active:bg-accent',
        destructive: 'bg-destructive active:bg-destructive/90',
        action: 'bg-action shadow-md shadow-black/10 active:bg-action/90',
        accent: 'bg-secondary-container shadow-md shadow-black/10 active:bg-secondary-container/90',
        link: '',
      },
      size: {
        sm: 'h-11 gap-1.5 px-4',
        default: 'h-12 px-6',
        lg: 'h-14 px-8',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

const buttonTextVariants = cva('font-sans-bold text-sm', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      container: 'text-primary-container-foreground',
      highlight: 'text-highlight-foreground',
      tonal: 'text-primary-soft-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-primary',
      inverse: 'text-background',
      ghost: 'text-foreground',
      destructive: 'text-destructive-foreground',
      link: 'text-primary underline',
      action: 'text-on-action',
      accent: 'text-on-secondary-container',
    },
    size: { sm: '', default: '', lg: 'text-base', icon: '' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

type ButtonProps = React.ComponentProps<typeof Pressable> &
  React.RefAttributes<typeof Pressable> &
  VariantProps<typeof buttonVariants>;

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <TextClassContext.Provider value={buttonTextVariants({ variant, size })}>
      <Pressable
        className={cn(props.disabled && 'opacity-50', buttonVariants({ variant, size }), className)}
        role="button"
        {...props}
      />
    </TextClassContext.Provider>
  );
}

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
