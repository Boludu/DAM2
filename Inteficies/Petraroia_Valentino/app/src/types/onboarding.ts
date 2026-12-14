export type LinkScenario = 'valid' | 'expired' | 'used' | 'invalid';
export type LinkErrorKind = 'expired' | 'used' | 'invalid';
export type FlowScreen =
  | 'welcome'
  | 'checking'
  | 'password'
  | 'profile'
  | 'club'
  | 'dashboard'
  | 'link-error'
  | 'link-confirmation';

export type LogoFile = {
  uri: string;
  name: string;
  mimeType: string | null;
  fileSize: number | null;
};

export type OnboardingDraft = {
  email: string;
  password: string;
  repeatPassword: string;
  firstName: string;
  lastName: string;
  mobilePhone: string;
  clubName: string;
  city: string;
  address: string;
  postalCode: string;
  contactEmail: string;
  logo: LogoFile | null;
};

export type FieldErrors = Record<string, string>;

export type SavedProgress = {
  draft: OnboardingDraft;
  currentStep: 'password' | 'profile' | 'club';
  openedAt: number;
  completed: boolean;
};
