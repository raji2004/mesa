import { Input, type InputProps } from '@/components/ui/input';
import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: InputProps) {
  return (
    <Input multiline textAlignVertical="top" className={cn('h-28 py-4', className)} {...props} />
  );
}

export { Textarea };
