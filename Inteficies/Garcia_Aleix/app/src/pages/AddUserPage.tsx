// S3 (Add user), E1 (first or last name empty), E2 (email empty or invalid), E3 (email already in the club),
// E4 (no role), E5 (saving fails), E7 (role chosen, no group).
import { RefObject, useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInputInstance, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { TextInput } from '../components/atoms/TextInput';
import { Banner } from '../components/molecules/Banner';
import { FormField } from '../components/molecules/FormField';
import { SelectOptionGroup } from '../components/molecules/SelectOptionGroup';
import { TopBar } from '../components/molecules/TopBar';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';
import { api, ApiError, Role, User } from '../services/api';
import groupsMock from '../mocks/groups.json';
import { isBlank, isEmail, isSameEmail } from '../utils/validators';

const FIRST_NAME_ERROR = 'Enter a first name.';
const LAST_NAME_ERROR = 'Enter a last name.';
const EMAIL_ERROR = 'Enter a valid email address.';
const EMAIL_EXISTS_ERROR = 'A user with this email already exists in your club.';
const ROLE_ERROR = 'Choose a role.';
const GROUP_ERROR = 'Choose a group.';
const GROUP_HELPER = 'Athlete: one group. Coach: one or more groups.';
const SAVE_FAILED_MESSAGE = 'We could not save the user. Try again.';

const ROLE_OPTIONS = [
  { value: 'Athlete', label: 'Athlete' },
  { value: 'Coach', label: 'Coach' },
];
const GROUP_OPTIONS = groupsMock.map((group) => ({ value: group, label: group }));

type FieldName = 'firstName' | 'lastName' | 'email' | 'role' | 'group';
type Errors = Partial<Record<FieldName, string>>;

export default function AddUserPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role | null>(null);
  const [groups, setGroups] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [saveFailed, setSaveFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const refs: Record<'firstName' | 'lastName' | 'email', RefObject<TextInputInstance | null>> = {
    firstName: useRef<TextInputInstance>(null),
    lastName: useRef<TextInputInstance>(null),
    email: useRef<TextInputInstance>(null),
  };

  useEffect(() => {
    let active = true;
    api.getUsers().then((list) => {
      if (active) setUsers(list);
    });
    return () => {
      active = false;
    };
  }, []);

  function clear(field: FieldName) {
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function chooseRole(next: Role) {
    setRole(next);
    // An Athlete has exactly one group: keep the first one already chosen.
    if (next === 'Athlete') setGroups((current) => current.slice(0, 1));
    clear('role');
  }

  function validate(): Errors {
    const next: Errors = {};
    if (isBlank(firstName)) next.firstName = FIRST_NAME_ERROR;
    if (isBlank(lastName)) next.lastName = LAST_NAME_ERROR;
    if (isBlank(email) || !isEmail(email)) next.email = EMAIL_ERROR;
    else if (users.some((user) => isSameEmail(user.email, email))) next.email = EMAIL_EXISTS_ERROR;
    if (!role) next.role = ROLE_ERROR;
    else if (groups.length === 0) next.group = GROUP_ERROR;
    return next;
  }

  async function save() {
    const next = validate();
    setErrors(next);
    setSaveFailed(false);

    const firstInvalid = (['firstName', 'lastName', 'email'] as const).find((field) => next[field]);
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }
    if (Object.keys(next).length > 0 || !role) return;

    setSaving(true);
    try {
      await api.addUser({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        role,
        groups,
      });
      router.replace({ pathname: '/story-2/users/list', params: { added: '1' } });
    } catch (error) {
      if (error instanceof ApiError && error.code === 'DUPLICATE_EMAIL') {
        setErrors({ email: EMAIL_EXISTS_ERROR });
        refs.email.current?.focus();
      } else {
        setSaveFailed(true);
      }
    } finally {
      setSaving(false);
    }
  }

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.navigate('/story-2/users');
  }

  return (
    <PageLayout
      topBar={<TopBar onBack={goBack} />}
      actions={
        <View style={styles.row}>
          <Button label="Cancel" variant="outlined" style={styles.grow} disabled={saving} onPress={goBack} />
          <Button label="Save user" style={styles.grow} disabled={saving} onPress={save} />
        </View>
      }
    >
      {saveFailed ? (
        <Banner variant="error" message={SAVE_FAILED_MESSAGE}>
          <Button label="Try again" variant="tonal" disabled={saving} onPress={save} />
        </Banner>
      ) : null}

      <MessageBlock title="Add user">
        <FormField label="First name" errorText={errors.firstName}>
          <TextInput
            ref={refs.firstName}
            value={firstName}
            onChangeText={(text) => {
              setFirstName(text);
              clear('firstName');
            }}
            autoComplete="given-name"
            invalid={errors.firstName !== undefined}
            accessibilityLabel="First name"
            accessibilityHint={errors.firstName}
          />
        </FormField>

        <FormField label="Last name" errorText={errors.lastName}>
          <TextInput
            ref={refs.lastName}
            value={lastName}
            onChangeText={(text) => {
              setLastName(text);
              clear('lastName');
            }}
            autoComplete="family-name"
            invalid={errors.lastName !== undefined}
            accessibilityLabel="Last name"
            accessibilityHint={errors.lastName}
          />
        </FormField>

        <FormField label="Email" errorText={errors.email}>
          <TextInput
            ref={refs.email}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              clear('email');
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            invalid={errors.email !== undefined}
            accessibilityLabel="Email"
            accessibilityHint={errors.email}
          />
        </FormField>

        <FormField label="Role" errorText={errors.role}>
          <SelectOptionGroup
            kind="radio"
            options={ROLE_OPTIONS}
            selected={role ? [role] : []}
            onChange={(next) => chooseRole(next[0] as Role)}
            invalid={errors.role !== undefined}
          />
        </FormField>

        <FormField label="Group" helperText={GROUP_HELPER} errorText={errors.group}>
          <SelectOptionGroup
            kind={role === 'Athlete' ? 'radio' : 'checkbox'}
            options={GROUP_OPTIONS}
            selected={groups}
            onChange={(next) => {
              setGroups(next);
              clear('group');
            }}
            disabled={!role}
            invalid={errors.group !== undefined}
          />
        </FormField>
      </MessageBlock>
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, flex: 1 },
  grow: { flex: 1 },
});
