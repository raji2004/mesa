import { IconButton } from '@/components/layout/IconButton';
import { Input, type InputProps } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import * as React from 'react';
import { View } from 'react-native';

type TextFieldProps = InputProps & {
  label: string;
  error?: string;
  hint?: string;
  labelClassName?: string;
  /** Show/hide button on password fields. */
  toggle?: boolean;
};

/** Uppercase label + input + hint/error, as on the sign-up and profile screens. */
function TextField({
  label,
  error,
  hint,
  multiline,
  secureTextEntry,
  className,
  labelClassName,
  toggle = true,
  ...props
}: TextFieldProps) {
  const [visible, setVisible] = React.useState(false);
  const Control = multiline ? Textarea : Input;
  return (
    <View className="gap-2">
      <View className="flex-row justify-between px-4">
        <Text
          className={cn('text-xs uppercase tracking-widest text-muted-foreground', labelClassName)}>
          {label}
        </Text>
        {hint ? <Text variant="caption">{hint}</Text> : null}
      </View>
      <View className="justify-center">
        <Control
          aria-label={label}
          invalid={!!error}
          secureTextEntry={secureTextEntry && !visible}
          className={cn(secureTextEntry && toggle && 'pr-14', className)}
          {...props}
        />
        {secureTextEntry && toggle ? (
          <IconButton
            name={visible ? 'visibility_off' : 'visibility'}
            label={visible ? 'Hide password' : 'Show password'}
            className="absolute right-3"
            iconClassName="text-outline"
            onPress={() => setVisible(!visible)}
          />
        ) : null}
      </View>
      {error ? <Text className="px-4 text-xs text-destructive">{error}</Text> : null}
    </View>
  );
}

export { TextField };
