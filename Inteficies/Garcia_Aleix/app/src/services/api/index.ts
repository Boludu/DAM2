// Simulated server. There is no backend: state lives in memory and is lost when the app reloads.
// Switches for the error cases live in app/src/mocks/settings.json.
import settings from '../../mocks/settings.json';
import owner from '../../mocks/owner.json';
import usersMock from '../../mocks/users.json';
import { isSameEmail } from '../../utils/validators';

export type LinkStatus = 'valid' | 'expired' | 'used' | 'invalid';
export type OnboardingStep = 'password' | 'profile' | 'club' | 'done';
// Story 01 uses EXPIRED and SAVE_FAILED; Story 02 adds NOT_FOUND and DUPLICATE_EMAIL.
export type ApiErrorCode = 'EXPIRED' | 'SAVE_FAILED' | 'NOT_FOUND' | 'DUPLICATE_EMAIL';

export type ClubData = {
  clubName: string;
  city: string;
  address: string;
  postalCode: string;
  contactEmail: string;
  logoUri: string | null;
};

export class ApiError extends Error {
  readonly code: ApiErrorCode;

  constructor(code: ApiErrorCode) {
    super(code);
    this.name = 'ApiError';
    this.code = code;
  }
}

type ServerState = {
  linkOpenedAt: number | null; // set the first time a valid link is opened
  step: OnboardingStep; // furthest step reached
  finished: boolean; // true once the setup has been saved (the link is used up)
};

const server: ServerState = { linkOpenedAt: null, step: 'password', finished: false };

const STEP_ORDER: OnboardingStep[] = ['password', 'profile', 'club', 'done'];

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const timeLimitMs = () => settings.onboardingTimeLimitMinutes * 60 * 1000;

const isExpiredByTime = () =>
  server.linkOpenedAt !== null && Date.now() - server.linkOpenedAt > timeLimitMs();

export async function openLink(): Promise<{ status: LinkStatus; email: string; step: OnboardingStep }> {
  await wait(600);
  const { errors } = settings;

  let status: LinkStatus = 'valid';
  if (errors.E3) status = 'invalid';
  else if (errors.E2 || server.finished) status = 'used';
  else if (errors.E1 || isExpiredByTime()) status = 'expired';

  if (status === 'valid' && server.linkOpenedAt === null) {
    server.linkOpenedAt = Date.now();
  }
  return { status, email: owner.email, step: server.step };
}

export async function requestNewLink(): Promise<{ email: string }> {
  await wait(600);
  // A new link starts a new time window for the same onboarding.
  server.linkOpenedAt = null;
  return { email: owner.email };
}

export async function advanceStep(to: 'profile' | 'club'): Promise<void> {
  await wait(400);
  if (isExpiredByTime()) throw new ApiError('EXPIRED');
  if (STEP_ORDER.indexOf(to) > STEP_ORDER.indexOf(server.step)) server.step = to;
}

export async function finishSetup(_club: ClubData): Promise<void> {
  await wait(800);
  if (isExpiredByTime()) throw new ApiError('EXPIRED');
  if (settings.errors.E12) throw new ApiError('SAVE_FAILED');
  server.finished = true;
  server.step = 'done';
}

// Called before Continue or Finish setup: an expired link stops the owner before any validation.
export async function checkTimeLimit(): Promise<void> {
  if (isExpiredByTime()) throw new ApiError("EXPIRED");
}

export async function getStep(): Promise<{ linkOpened: boolean; step: OnboardingStep }> {
  await wait(200);
  return { linkOpened: server.linkOpenedAt !== null, step: server.step };
}

// ---- Story 02: users. Kept in memory only: a reload brings back the initial list. ----

export type Role = 'Athlete' | 'Coach';

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  groups: string[];
  dateAdded: string; // yyyy-mm-dd
};

export type NewUser = Omit<User, 'id' | 'dateAdded'>;

let usersStore: User[] = settings.clubStartsWithUsers ? (usersMock as User[]) : [];

export async function getUsers(): Promise<User[]> {
  await wait(300);
  return [...usersStore];
}

export async function getUser(id: string): Promise<User> {
  await wait(300);
  const found = usersStore.find((user) => user.id === id);
  if (!found) throw new ApiError('NOT_FOUND');
  return found;
}

export async function addUser(input: NewUser): Promise<User> {
  await wait(800);
  if (settings.saveUserFails) throw new ApiError('SAVE_FAILED');
  if (usersStore.some((user) => isSameEmail(user.email, input.email))) throw new ApiError('DUPLICATE_EMAIL');
  const user: User = { ...input, id: `u${Date.now()}`, dateAdded: new Date().toISOString().slice(0, 10) };
  usersStore = [...usersStore, user];
  return user;
}

export const api = {
  openLink,
  requestNewLink,
  checkTimeLimit,
  advanceStep,
  finishSetup,
  getStep,
  getUsers,
  getUser,
  addUser,
};
