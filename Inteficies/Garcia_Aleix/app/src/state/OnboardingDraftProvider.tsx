// Keeps what the owner typed in S3–S5, so "Back" and a second visit through the link keep the data.
import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import owner from '../mocks/owner.json';
import club from '../mocks/club.json';

export type LogoFile = { uri: string; name: string };

export type OnboardingDraft = {
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  clubName: string;
  city: string;
  address: string;
  postalCode: string;
  contactEmail: string;
  logo: LogoFile | null;
};

const initialDraft: OnboardingDraft = {
  password: '',
  firstName: '',
  lastName: '',
  phone: '',
  clubName: club.clubName,
  city: club.city,
  address: club.address,
  postalCode: club.postalCode,
  contactEmail: owner.email,
  logo: null,
};

type DraftContextValue = {
  draft: OnboardingDraft;
  update: (patch: Partial<OnboardingDraft>) => void;
};

const DraftContext = createContext<DraftContextValue | null>(null);

export function OnboardingDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<OnboardingDraft>(initialDraft);

  const update = useCallback((patch: Partial<OnboardingDraft>) => {
    setDraft((current) => ({ ...current, ...patch }));
  }, []);

  const value = useMemo(() => ({ draft, update }), [draft, update]);

  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>;
}

export function useOnboardingDraft(): DraftContextValue {
  const context = useContext(DraftContext);
  if (!context) throw new Error('useOnboardingDraft must be used inside OnboardingDraftProvider');
  return context;
}
