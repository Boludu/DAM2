import { useEffect, useRef } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';
import type { FieldErrors } from '../../types/onboarding';
import { colors, spacing } from '../../theme/tokens';
import { FormField } from '../molecules/FormField';
import { FormActions } from '../molecules/FormActions';
import { StepHeader } from '../molecules/StepHeader';

type Props = {
  firstName: string;
  lastName: string;
  mobilePhone: string;
  errors: FieldErrors;
  onFirstNameChange: (value: string) => void;
  onLastNameChange: (value: string) => void;
  onMobilePhoneChange: (value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  loading?: boolean;
};

export function ProfileForm({ firstName, lastName, mobilePhone, errors, onFirstNameChange, onLastNameChange, onMobilePhoneChange, onBack, onSubmit, loading = false }: Props) {
  const firstNameRef = useRef<TextInputInstance>(null);
  const lastNameRef = useRef<TextInputInstance>(null);
  const phoneRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    if (errors.firstName) firstNameRef.current?.focus();
    else if (errors.lastName) lastNameRef.current?.focus();
    else if (errors.mobilePhone) phoneRef.current?.focus();
  }, [errors.firstName, errors.lastName, errors.mobilePhone]);

  return (
    <View style={styles.container}>
      <StepHeader title="Your profile" />
      <View style={styles.fields}>
        <FormField label="First name" value={firstName} onChangeText={onFirstNameChange} error={errors.firstName} inputRef={firstNameRef} autoComplete="given-name" returnKeyType="next" onSubmitEditing={() => lastNameRef.current?.focus()} />
        <FormField label="Last name" value={lastName} onChangeText={onLastNameChange} error={errors.lastName} inputRef={lastNameRef} autoComplete="family-name" returnKeyType="next" onSubmitEditing={() => phoneRef.current?.focus()} />
        <FormField label="Mobile phone (optional)" value={mobilePhone} onChangeText={onMobilePhoneChange} error={errors.mobilePhone} inputRef={phoneRef} keyboardType="number-pad" maxLength={9} placeholder="9 digits" returnKeyType="done" onSubmitEditing={onSubmit} />
      </View>
      <FormActions primaryLabel="Continue" onPrimary={onSubmit} secondaryLabel="Back" onSecondary={onBack} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.xl }, fields: { gap: spacing.lg } });
