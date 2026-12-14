export type UserRole = 'Athlete' | 'Coach';

export type ClubUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  groups: string[];
  dateAdded: string;
};

export type NewClubUser = Omit<ClubUser, 'id'>;

export type UserDraft = {
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole | null;
  groups: string[];
};

export type UserFieldErrors = Partial<Record<keyof UserDraft, string>>;
