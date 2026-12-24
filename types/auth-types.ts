export type Tokens = { access_token: string; refresh_token: string };

export type Session = Tokens & { expires_in: number; is_new_user?: boolean };

export type Credentials = { email: string; password: string };

export type AvatarPickerProps = {
  name: string;
  value?: string;
  onChange: (url: string) => void;
};

export type SocialButtonsProps = { rounded?: string };

export type OrDividerProps = { className?: string; textClassName?: string };

export type PasswordReset = { token: string; password: string };
