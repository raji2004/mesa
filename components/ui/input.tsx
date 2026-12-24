import { useThemeColors } from '@/lib/theme';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Platform, TextInput } from 'react-native';

const inputVariants = cva(
  cn(
    'w-full rounded-[24px] border-2 px-6 font-sans text-base text-foreground',
    Platform.select({ web: 'outline-none' })
  ),
  {
    variants: {
      variant: {
        filled: 'border-transparent bg-surface-container-low focus:border-ring',
        high: 'border-transparent bg-surface-container-high focus:border-ring',
        outline: 'border-border bg-card focus:border-ring',
      },
      size: { default: 'h-14', sm: 'h-11', lg: 'h-16' },
      invalid: { true: 'border-destructive focus:border-destructive', false: '' },
    },
    defaultVariants: { variant: 'filled', size: 'default', invalid: false },
  }
);

type InputProps = React.ComponentProps<typeof TextInput> &
  React.RefAttributes<TextInput> &
  VariantProps<typeof inputVariants>;

function Input({ className, variant, size, invalid, ...props }: InputProps) {
  const colors = useThemeColors();
  return (
    <TextInput
      className={cn(
        inputVariants({ variant, size, invalid }),
        props.editable === false && 'opacity-50',
        className
      )}
      placeholderTextColor={colors.outline}
      {...props}
    />
  );
}

export { Input, inputVariants };
export type { InputProps };
