import { cn } from '@/lib/utils';
import { Slot } from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Platform, Text as RNText, type Role } from 'react-native';

const textVariants = cva(
  cn('font-sans text-base text-foreground', Platform.select({ web: 'select-text' })),
  {
    variants: {
      variant: {
        default: '',
        display: 'font-serif-bold text-display',
        headline: 'font-serif-bold text-headline text-primary',
        title: 'font-serif-bold text-title',
        subtitle: 'font-serif-bold text-subtitle',
        section: 'font-serif-italic text-subtitle',
        lead: 'text-base leading-6 text-muted-foreground',
        label: 'font-sans-semibold text-sm',
        small: 'text-sm leading-5',
        muted: 'text-sm leading-5 text-muted-foreground',
        caption: 'text-xs text-muted-foreground',
        overline: 'font-sans-bold text-overline uppercase text-muted-foreground',
        eyebrow: 'font-sans-bold text-[10px] uppercase tracking-widest',
        eyebrowLg: 'font-sans-bold text-xs uppercase tracking-widest',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

type TextVariantProps = VariantProps<typeof textVariants>;
type TextVariant = NonNullable<TextVariantProps['variant']>;

const HEADING_LEVEL: Partial<Record<TextVariant, string>> = {
  display: '1',
  headline: '1',
  title: '2',
  subtitle: '3',
  section: '3',
};

const TextClassContext = React.createContext<string | undefined>(undefined);

function Text({
  className,
  asChild = false,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof RNText> &
  React.RefAttributes<typeof RNText> &
  TextVariantProps & { asChild?: boolean }) {
  const textClass = React.useContext(TextClassContext);
  const Component = asChild ? Slot : RNText;
  const level = variant ? HEADING_LEVEL[variant] : undefined;
  return (
    <Component
      className={cn(textVariants({ variant }), textClass, className)}
      role={level ? ('heading' as Role) : undefined}
      aria-level={level}
      {...props}
    />
  );
}

export { Text, TextClassContext, textVariants };
