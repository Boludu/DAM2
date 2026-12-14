import { useCallback, useEffect, useState } from 'react';
import { addUser, getGroups, getUser, getUsers } from '../services/api';
import type { ClubUser, UserDraft, UserFieldErrors } from '../types/users';
import { AddUserScreen } from '../screens/AddUserScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { EmptyUsersScreen } from '../screens/EmptyUsersScreen';
import { UserDetailScreen } from '../screens/UserDetailScreen';
import { UsersListScreen } from '../screens/UsersListScreen';
import { UsersSectionScreen } from '../screens/UsersSectionScreen';

type Story2Screen = 'dashboard' | 'users-section' | 'empty-users' | 'add-user' | 'users-list' | 'user-detail';

const createEmptyDraft = (): UserDraft => ({ firstName: '', lastName: '', email: '', role: null, groups: [] });
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function UsersFlow() {
  const [screen, setScreen] = useState<Story2Screen>('dashboard');
  const [history, setHistory] = useState<Story2Screen[]>([]);
  const [users, setUsers] = useState<ClubUser[]>([]);
  const [groups, setGroups] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [draft, setDraft] = useState<UserDraft>(createEmptyDraft);
  const [errors, setErrors] = useState<UserFieldErrors>({});
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [userAdded, setUserAdded] = useState(false);
  const [detailUser, setDetailUser] = useState<ClubUser | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([getUsers(), getGroups()]).then(([initialUsers, availableGroups]) => {
      if (!active) return;
      setUsers(initialUsers);
      setGroups(availableGroups);
      setReady(true);
    });
    return () => { active = false; };
  }, []);

  const navigate = useCallback((next: Story2Screen) => {
    setHistory((previous) => [...previous, screen]);
    setScreen(next);
  }, [screen]);

  const back = useCallback(() => {
    const previousScreen = history[history.length - 1];
    if (!previousScreen) return;
    setHistory((current) => current.slice(0, -1));
    setScreen(previousScreen);
  }, [history]);

  const openAddUser = useCallback(() => {
    setDraft(createEmptyDraft());
    setErrors({});
    setSaveError(false);
    setUserAdded(false);
    navigate('add-user');
  }, [navigate]);

  const leaveAddUser = useCallback(() => {
    setDraft(createEmptyDraft());
    setErrors({});
    setSaveError(false);
    back();
  }, [back]);

  const changeDraft = useCallback(<K extends keyof UserDraft>(field: K, value: UserDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      if (field === 'role') delete next.groups;
      return next;
    });
    setSaveError(false);
  }, []);

  const submitUser = useCallback(async () => {
    const nextErrors: UserFieldErrors = {};
    if (!draft.firstName.trim()) nextErrors.firstName = 'Enter a first name.';
    if (!draft.lastName.trim()) nextErrors.lastName = 'Enter a last name.';
    if (!emailPattern.test(draft.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    } else if (users.some((user) => user.email.trim().toLowerCase() === draft.email.trim().toLowerCase())) {
      nextErrors.email = 'A user with this email already exists in your club.';
    }
    if (!draft.role) nextErrors.role = 'Choose a role.';
    if (draft.role && draft.groups.length === 0) nextErrors.groups = 'Choose a group.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (!draft.role) return;

    setBusy(true);
    setSaveError(false);
    const result = await addUser({
      firstName: draft.firstName.trim(),
      lastName: draft.lastName.trim(),
      email: draft.email.trim(),
      role: draft.role,
      groups: draft.groups,
      dateAdded: new Date().toISOString().slice(0, 10),
    });
    setBusy(false);
    if (!result.ok) {
      setSaveError(true);
      return;
    }

    setUsers((current) => [...current, result.user]);
    setDraft(createEmptyDraft());
    setErrors({});
    setSaveError(false);
    setUserAdded(true);
    navigate('users-list');
  }, [draft, navigate, users]);

  const openUserDetail = useCallback(async (id: string) => {
    const user = await getUser(id);
    setDetailUser(user);
    navigate('user-detail');
  }, [navigate]);

  switch (screen) {
    case 'dashboard':
      return <DashboardScreen onOpenUsers={() => navigate('users-section')} />;
    case 'users-section':
      return <UsersSectionScreen onBack={back} onAddUsers={() => navigate(users.length ? 'users-list' : 'empty-users')} loading={!ready} />;
    case 'empty-users':
      return <EmptyUsersScreen onBack={back} onAddUser={openAddUser} />;
    case 'add-user':
      return <AddUserScreen values={draft} errors={errors} groups={groups} loading={busy} saveError={saveError} onChange={changeDraft} onBack={leaveAddUser} onSubmit={submitUser} />;
    case 'users-list':
      return <UsersListScreen users={users} added={userAdded} onBack={back} onAddUser={openAddUser} onSelectUser={openUserDetail} />;
    case 'user-detail':
      return <UserDetailScreen user={detailUser} onBack={back} />;
  }
}
