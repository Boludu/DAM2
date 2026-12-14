// S5, E8, E9, E10, E11, E12, E13
import type { FieldErrors, LogoFile } from '../types/onboarding';
import { OnboardingTemplate } from '../components/templates/OnboardingTemplate';
import { ClubSetupForm } from '../components/organisms/ClubSetupForm';

type Props = {
  values: { clubName: string; city: string; address: string; postalCode: string; contactEmail: string; logo: LogoFile | null };
  errors: FieldErrors;
  saveError: boolean;
  loading: boolean;
  onChange: (field: keyof Props['values'], value: string | LogoFile | null) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export function ClubSetupScreen(props: Props) {
  return <OnboardingTemplate step={3}><ClubSetupForm {...props} /></OnboardingTemplate>;
}
