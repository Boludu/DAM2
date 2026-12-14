// S3, E4, E5
import type { FieldErrors } from '../types/onboarding';
import { OnboardingTemplate } from '../components/templates/OnboardingTemplate';
import { PasswordForm } from '../components/organisms/PasswordForm';

type Props = {
  email: string;
  password: string;
  repeatPassword: string;
  errors: FieldErrors;
  onPasswordChange: (value: string) => void;
  onRepeatPasswordChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
};

export function PasswordStepScreen(props: Props) {
  return <OnboardingTemplate step={1}><PasswordForm {...props} /></OnboardingTemplate>;
}
