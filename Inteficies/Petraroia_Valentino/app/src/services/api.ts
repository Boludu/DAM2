import onboarding from '../mocks/onboarding.json';
import settings from '../mocks/settings.json';
import type { LinkErrorKind, LinkScenario, OnboardingDraft } from '../types/onboarding';
import groups from '../mocks/groups.json';
import users from '../mocks/users.json';
import type { ClubUser, NewClubUser } from '../types/users';

const delay = (duration = settings.apiDelayMs) => new Promise<void>((resolve) => setTimeout(resolve, duration));

export type LinkCheckResult =
  | { ok: true }
  | { ok: false; reason: LinkErrorKind };

export async function checkLink(): Promise<LinkCheckResult> {
  await delay();
  const scenario = settings.linkScenario as LinkScenario;
  if (scenario === 'expired' || settings.linkAgeHours >= 24) {
    return { ok: false, reason: 'expired' };
  }
  if (scenario === 'used' || scenario === 'invalid') {
    return { ok: false, reason: scenario };
  }
  return { ok: true };
}

export async function requestNewLink(): Promise<{ maskedEmail: string }> {
  await delay();
  return { maskedEmail: onboarding.owner.maskedEmail };
}

export async function finishSetup(_draft: OnboardingDraft): Promise<{ ok: boolean }> {
  await delay();
  return { ok: !settings.saveFails };
}

export const sessionDurationMs = settings.sessionDurationMinutes * 60 * 1000;

let sessionUsers: ClubUser[] | null = null;

function initializeUsers() {
  if (sessionUsers !== null) return;
  sessionUsers = settings.startWithUsers
    ? (users as ClubUser[]).map((user) => ({ ...user, groups: [...user.groups] }))
    : [];
}

export async function getUsers(): Promise<ClubUser[]> {
  await delay();
  initializeUsers();
  return (sessionUsers ?? []).map((user) => ({ ...user, groups: [...user.groups] }));
}

export async function getGroups(): Promise<string[]> {
  await delay();
  return [...groups];
}

export async function getUser(id: string): Promise<ClubUser | null> {
  await delay();
  if (settings.userDetailMissing) return null;
  initializeUsers();
  const user = (sessionUsers ?? []).find((candidate) => candidate.id === id);
  return user ? { ...user, groups: [...user.groups] } : null;
}

export async function addUser(newUser: NewClubUser): Promise<{ ok: true; user: ClubUser } | { ok: false }> {
  await delay();
  if (settings.userSaveFails) return { ok: false };
  initializeUsers();
  const user: ClubUser = {
    ...newUser,
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    groups: [...newUser.groups],
  };
  sessionUsers = [...(sessionUsers ?? []), user];
  return { ok: true, user: { ...user, groups: [...user.groups] } };
}
