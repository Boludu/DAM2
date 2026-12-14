import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import onboarding from '../mocks/onboarding.json';
import { checkLink, finishSetup, requestNewLink, sessionDurationMs } from '../services/api';
import { validateClub, validateLogo, validatePassword, validateProfile } from '../utils/validation';
import type { FieldErrors, FlowScreen, LinkErrorKind, LogoFile, OnboardingDraft, SavedProgress } from '../types/onboarding';
import { CheckingLinkScreen } from '../screens/CheckingLinkScreen';
import { ClubSetupScreen } from '../screens/ClubSetupScreen';
import { FirstVisitDashboardScreen } from '../screens/FirstVisitDashboardScreen';
import { LinkErrorScreen } from '../screens/LinkErrorScreen';
import { NewLinkConfirmationScreen } from '../screens/NewLinkConfirmationScreen';
import { PasswordStepScreen } from '../screens/PasswordStepScreen';
import { ProfileStepScreen } from '../screens/ProfileStepScreen';
import { WelcomeEmailScreen } from '../screens/WelcomeEmailScreen';

const STORAGE_KEY = 'club-manager-onboarding-v1';
const CREDENTIALS_KEY = 'club-manager-onboarding-credentials-v1';
type OnboardingStep = SavedProgress['currentStep'];

type SavedCredentials = Pick<OnboardingDraft, 'password' | 'repeatPassword'>;

async function persistProgress(progress: SavedProgress) {
  const safeProgress: SavedProgress = {
    ...progress,
    draft: { ...progress.draft, password: '', repeatPassword: '' },
  };
  const credentials: SavedCredentials = {
    password: progress.draft.password,
    repeatPassword: progress.draft.repeatPassword,
  };
  await Promise.all([
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(safeProgress)),
    SecureStore.setItemAsync(CREDENTIALS_KEY, JSON.stringify(credentials)),
  ]);
}

function createInitialDraft(): OnboardingDraft {
  return {
    email: onboarding.owner.email,
    password: '',
    repeatPassword: '',
    firstName: '',
    lastName: '',
    mobilePhone: '',
    clubName: '',
    city: '',
    address: '',
    postalCode: '',
    contactEmail: onboarding.club.contactEmail,
    logo: null,
  };
}

export function OnboardingFlow() {
  const [screen, setScreen] = useState<FlowScreen>('welcome');
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('password');
  const [draft, setDraft] = useState<OnboardingDraft>(createInitialDraft);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [linkError, setLinkError] = useState<LinkErrorKind>('expired');
  const [maskedEmail, setMaskedEmail] = useState(onboarding.owner.maskedEmail);
  const [openedAt, setOpenedAt] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    if (!openedAt || !['password', 'profile', 'club'].includes(screen)) return;
    const progress: SavedProgress = { draft, currentStep, openedAt, completed: false };
    persistProgress(progress).catch(() => undefined);
  }, [currentStep, draft, openedAt, screen]);

  const changeDraft = useCallback(<K extends keyof OnboardingDraft>(field: K, value: OnboardingDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      if (field === 'password' || field === 'repeatPassword') delete next.repeatPassword;
      return next;
    });
  }, []);

  const showLinkError = useCallback((kind: LinkErrorKind) => {
    setLinkError(kind);
    setScreen('link-error');
    setBusy(false);
  }, []);

  const openLink = useCallback(async () => {
    setScreen('checking');
    setErrors({});
    setSaveError(false);
    const [result, stored, credentials] = await Promise.all([
      checkLink(),
      AsyncStorage.getItem(STORAGE_KEY).then((value) => value ? JSON.parse(value) as SavedProgress : null),
      SecureStore.getItemAsync(CREDENTIALS_KEY)
        .then((value) => value ? JSON.parse(value) as SavedCredentials : null)
        .catch(() => null),
    ]);
    const restoredDraft = stored ? {
      ...stored.draft,
      password: credentials?.password ?? '',
      repeatPassword: credentials?.repeatPassword ?? '',
    } : null;

    if (stored?.completed) {
      showLinkError('used');
      return;
    }
    if (!result.ok) {
      showLinkError(result.reason);
      return;
    }

    const now = Date.now();
    if (stored && now - stored.openedAt >= sessionDurationMs) {
      setOpenedAt(stored.openedAt);
      if (restoredDraft) setDraft(restoredDraft);
      showLinkError('expired');
      return;
    }

    if (stored) {
      setDraft({ ...restoredDraft!, email: onboarding.owner.email });
      setOpenedAt(stored.openedAt);
      setCurrentStep(stored.currentStep);
      setScreen(stored.currentStep);
      return;
    }

    const freshDraft = createInitialDraft();
    setDraft(freshDraft);
    setOpenedAt(now);
    setCurrentStep('password');
    setScreen('password');
  }, [showLinkError]);

  const checkSessionTime = useCallback(() => {
    if (openedAt !== null && Date.now() - openedAt >= sessionDurationMs) {
      showLinkError('expired');
      return false;
    }
    return true;
  }, [openedAt, showLinkError]);

  const submitPassword = useCallback(() => {
    if (!checkSessionTime()) return;
    const validation = validatePassword(draft);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    setErrors({});
    setCurrentStep('profile');
    setScreen('profile');
  }, [checkSessionTime, draft]);

  const submitProfile = useCallback(() => {
    if (!checkSessionTime()) return;
    const validation = validateProfile(draft);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    setErrors({});
    setCurrentStep('club');
    setScreen('club');
  }, [checkSessionTime, draft]);

  const goBackToPassword = useCallback(() => {
    setErrors({});
    setCurrentStep('password');
    setScreen('password');
  }, []);

  const goBackToProfile = useCallback(() => {
    setErrors({});
    setCurrentStep('profile');
    setScreen('profile');
  }, []);

  const changeClubField = useCallback((field: 'clubName' | 'city' | 'address' | 'postalCode' | 'contactEmail' | 'logo', value: string | LogoFile | null) => {
    if (field === 'logo') {
      const file = value as LogoFile | null;
      const logoErrors = validateLogo(file);
      if (logoErrors.length) {
        changeDraft('logo', null);
        setErrors((current) => ({ ...current, logo: logoErrors.join(' ') }));
        return;
      }
      changeDraft('logo', file);
      return;
    }
    changeDraft(field, value as string);
  }, [changeDraft]);

  const submitClub = useCallback(async () => {
    if (!checkSessionTime()) return;
    const validation = validateClub(draft);
    const logoErrors = validateLogo(draft.logo);
    if (logoErrors.length) validation.logo = logoErrors.join(' ');
    setErrors(validation);
    if (Object.keys(validation).length) return;

    setBusy(true);
    setSaveError(false);
    const result = await finishSetup(draft);
    setBusy(false);
    if (!result.ok) {
      setSaveError(true);
      return;
    }

    setErrors({});
    await persistProgress({ draft, currentStep: 'club', openedAt: openedAt ?? Date.now(), completed: true });
    await SecureStore.deleteItemAsync(CREDENTIALS_KEY).catch(() => undefined);
    setScreen('dashboard');
  }, [checkSessionTime, draft, openedAt]);

  const requestLink = useCallback(async () => {
    setBusy(true);
    const result = await requestNewLink();
    setMaskedEmail(result.maskedEmail);
    setBusy(false);
    setScreen('link-confirmation');
  }, []);

  const content = useMemo(() => {
    switch (screen) {
      case 'welcome':
        return <WelcomeEmailScreen onOpenLink={openLink} />;
      case 'checking':
        return <CheckingLinkScreen />;
      case 'password':
        return <PasswordStepScreen email={draft.email} password={draft.password} repeatPassword={draft.repeatPassword} errors={errors} onPasswordChange={(value) => changeDraft('password', value)} onRepeatPasswordChange={(value) => changeDraft('repeatPassword', value)} onSubmit={submitPassword} />;
      case 'profile':
        return <ProfileStepScreen firstName={draft.firstName} lastName={draft.lastName} mobilePhone={draft.mobilePhone} errors={errors} onFirstNameChange={(value) => changeDraft('firstName', value)} onLastNameChange={(value) => changeDraft('lastName', value)} onMobilePhoneChange={(value) => changeDraft('mobilePhone', value.replace(/\D/g, '').slice(0, 9))} onBack={goBackToPassword} onSubmit={submitProfile} />;
      case 'club':
        return <ClubSetupScreen values={{ clubName: draft.clubName, city: draft.city, address: draft.address, postalCode: draft.postalCode, contactEmail: draft.contactEmail, logo: draft.logo }} errors={errors} saveError={saveError} loading={busy} onChange={changeClubField} onBack={goBackToProfile} onSubmit={submitClub} />;
      case 'dashboard':
        return <FirstVisitDashboardScreen />;
      case 'link-error':
        return <LinkErrorScreen kind={linkError} onRequestNewLink={requestLink} loading={busy} />;
      case 'link-confirmation':
        return <NewLinkConfirmationScreen maskedEmail={maskedEmail} />;
    }
  }, [busy, changeClubField, changeDraft, draft, errors, goBackToPassword, goBackToProfile, linkError, maskedEmail, openLink, requestLink, saveError, screen, submitClub, submitPassword, submitProfile]);

  return content;
}
