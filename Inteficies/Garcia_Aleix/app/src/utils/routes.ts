// Maps onboarding steps and link statuses to the route that shows them.
import type { LinkStatus, OnboardingStep } from '../services/api';

export const routeForStep = (step: OnboardingStep): string => {
  switch (step) {
    case 'password':
      return '/story-1/password';
    case 'profile':
      return '/story-1/profile';
    case 'club':
      return '/story-1/club';
    case 'done':
      return '/story-1/ready';
  }
};

export const routeForBlockedLink: Record<Exclude<LinkStatus, 'valid'>, string> = {
  expired: '/story-1/expired',
  used: '/story-1/already-used',
  invalid: '/story-1/not-valid',
};
