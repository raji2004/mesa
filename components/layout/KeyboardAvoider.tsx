import type { KeyboardAvoiderProps } from '@/types/layout-types';
import { KeyboardAvoidingView, Platform } from 'react-native';

export function KeyboardAvoider({ children }: KeyboardAvoiderProps) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1">
      {children}
    </KeyboardAvoidingView>
  );
}
