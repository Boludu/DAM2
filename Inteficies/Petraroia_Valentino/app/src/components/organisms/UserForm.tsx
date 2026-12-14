import { useEffect, useRef, type ComponentRef } from 'react';
import { AccessibilityInfo, findNodeHandle, StyleSheet, View, type TextInputInstance } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import type { UserDraft, UserFieldErrors, UserRole } from '../../types/users';
import { AppText } from '../atoms/AppText';
import { FormField } from '../molecules/FormField';
import { FormActions } from '../molecules/FormActions';
import { ChoiceOption } from '../molecules/ChoiceOption';
import { InlineErrorText } from '../atoms/InlineErrorText';

type Props = {
  values: UserDraft;
  errors: UserFieldErrors;
  groups: string[];
  loading: boolean;
  onChange: <K extends keyof UserDraft>(field: K, value: UserDraft[K]) => void;
  onCancel: () => void;
  onSubmit: () => void;
};

function focusAccessibleField(field: ComponentRef<typeof View> | null) {
  const node = field ? findNodeHandle(field) : null;
  if (typeof node === 'number') AccessibilityInfo.setAccessibilityFocus(node);
}

export function UserForm({ values, errors, groups, loading, onChange, onCancel, onSubmit }: Props) {
  const firstNameRef = useRef<TextInputInstance>(null);
  const lastNameRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);
  const roleRef = useRef<ComponentRef<typeof View>>(null);
  const groupRef = useRef<ComponentRef<typeof View>>(null);

  useEffect(() => {
    if (errors.firstName) firstNameRef.current?.focus();
    else if (errors.lastName) lastNameRef.current?.focus();
    else if (errors.email) emailRef.current?.focus();
    else if (errors.role) focusAccessibleField(roleRef.current);
    else if (errors.groups) focusAccessibleField(groupRef.current);
  }, [errors]);

  const chooseRole = (role: UserRole) => {
    onChange('role', role);
    onChange('groups', role === 'Athlete' ? values.groups.slice(0, 1) : values.groups);
  };

  const toggleGroup = (group: string) => {
    if (values.role === 'Athlete') {
      onChange('groups', [group]);
    } else {
      const next = values.groups.includes(group)
        ? values.groups.filter((selected) => selected !== group)
        : [...values.groups, group];
      onChange('groups', next);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.fields}>
        <FormField label="First name" value={values.firstName} onChangeText={(value) => onChange('firstName', value)} error={errors.firstName} inputRef={firstNameRef} autoComplete="given-name" returnKeyType="next" onSubmitEditing={() => lastNameRef.current?.focus()} />
        <FormField label="Last name" value={values.lastName} onChangeText={(value) => onChange('lastName', value)} error={errors.lastName} inputRef={lastNameRef} autoComplete="family-name" returnKeyType="next" onSubmitEditing={() => emailRef.current?.focus()} />
        <FormField label="Email" value={values.email} onChangeText={(value) => onChange('email', value)} error={errors.email} inputRef={emailRef} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} returnKeyType="done" onSubmitEditing={onSubmit} />
      </View>

      <View style={styles.choiceGroup} ref={roleRef} accessible accessibilityLabel="Role">
        <AppText variant="labelLarge" color={colors.onSurfaceVariant}>Role</AppText>
        <View style={styles.options}>
          <ChoiceOption label="Athlete" selected={values.role === 'Athlete'} selectionMode="radio" onPress={() => chooseRole('Athlete')} />
          <ChoiceOption label="Coach" selected={values.role === 'Coach'} selectionMode="radio" onPress={() => chooseRole('Coach')} />
        </View>
        <InlineErrorText message={errors.role} />
      </View>

      <View style={[styles.choiceGroup, !values.role && styles.disabledGroup]} ref={groupRef} accessible accessibilityLabel="Group" accessibilityState={{ disabled: !values.role }}>
        <AppText variant="labelLarge" color={colors.onSurfaceVariant}>Group</AppText>
        <View style={styles.options}>
          {groups.map((group) => (
            <ChoiceOption
              key={group}
              label={group}
              selected={values.groups.includes(group)}
              disabled={!values.role}
              selectionMode={values.role === 'Athlete' ? 'radio' : 'checkbox'}
              onPress={() => toggleGroup(group)}
            />
          ))}
        </View>
        <InlineErrorText message={errors.groups} />
      </View>

      <FormActions primaryLabel="Save user" onPrimary={onSubmit} secondaryLabel="Cancel" onSecondary={onCancel} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  fields: { gap: spacing.md },
  choiceGroup: { gap: spacing.sm },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  disabledGroup: { opacity: 0.6 },
});
