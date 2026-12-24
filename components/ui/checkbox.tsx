import { Symbol } from '@/components/ui/symbol';
import { cn } from '@/lib/utils';
import * as CheckboxPrimitive from '@rn-primitives/checkbox';

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      hitSlop={12}
      className={cn(
        'size-6 items-center justify-center rounded-md border-2',
        props.checked ? 'border-primary bg-primary' : 'border-outline bg-card',
        props.disabled && 'opacity-50',
        className
      )}
      {...props}>
      <CheckboxPrimitive.Indicator>
        <Symbol name="check" size={18} className="text-white" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
