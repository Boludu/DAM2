import { useEffect, useRef } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';
import type { FieldErrors } from '../../types/onboarding';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';
import { FormField } from '../molecules/FormField';
import { FormActions } from '../molecules/FormActions';
import { PasswordRules } from '../molecules/PasswordRules';
import { StepHeader } from '../molecules/StepHeader';

type Props = {
  email: string;
  password: string;
  repeatPassword: string;
  errors: FieldErrors;
  onPasswordChange: (value: string) => void;
  onRepeatPasswordChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
};

export function PasswordForm({ email, password, repeatPassword, errors, onPasswordChange, onRepeatPasswordChange, onSubmit, loading = false }: Props) {
  const passwordRef = useRef<TextInputInstance>(null);
  const repeatRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    if (errors.password) passwordRef.current?.focus();
    else if (errors.repeatPassword) repeatRef.current?.focus();
  }, [errors.password, errors.repeatPassword]);

  return (
    <View style={styles.container}>
      <StepHeader title="Create your password" />
      <View style={styles.fields}>
        <FormField label="Email" value={email} editable={false} autoCapitalize="none" keyboardType="email-address" />
        <FormField label="Password" value={password} onChangeText={onPasswordChange} error={errors.password} secureTextEntry autoCapitalize="none" inputRef={passwordRef} returnKeyType="next" onSubmitEditing={() => repeatRef.current?.focus()} />
        <PasswordRules password={password} />
        <FormField label="Repeat password" value={repeatPassword} onChangeText={onRepeatPasswordChange} error={errors.repeatPassword} secureTextEntry autoCapitalize="none" inputRef={repeatRef} returnKeyType="done" onSubmitEditing={onSubmit} />
      </View>
      {Object.keys(errors).length ? <AppText accessibilityRole="alert" variant="bodySmall" color={colors.error}>Please correct the highlighted fields.</AppText> : null}
      <FormActions primaryLabel="Continue" onPrimary={onSubmit} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.xl }, fields: { gap: spacing.lg } });
