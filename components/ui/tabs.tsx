import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import * as TabsPrimitive from '@rn-primitives/tabs';

const Tabs = TabsPrimitive.Root;
const TabsContent = TabsPrimitive.Content;

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List className={cn('flex-row border-b border-border', className)} {...props} />
  );
}

/** Underline tab, as on the profile screen. */
function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const { value } = TabsPrimitive.useRootContext();
  const active = value === props.value;
  return (
    <TextClassContext.Provider
      value={cn(
        'text-sm',
        active ? 'font-sans-bold text-primary' : 'font-sans-medium text-muted-foreground'
      )}>
      <TabsPrimitive.Trigger
        className={cn(
          'h-12 flex-1 items-center justify-center border-b-2',
          active ? 'border-primary' : 'border-transparent',
          className
        )}
        {...props}
      />
    </TextClassContext.Provider>
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
