import { useEffect, useRef } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';
import type { FieldErrors, LogoFile } from '../../types/onboarding';
import { colors, spacing } from '../../theme/tokens';
import { FormField } from '../molecules/FormField';
import { FormActions } from '../molecules/FormActions';
import { ImagePickerField } from '../molecules/ImagePickerField';
import { StatusBanner } from '../molecules/StatusBanner';
import { StepHeader } from '../molecules/StepHeader';

type Props = {
  values: { clubName: string; city: string; address: string; postalCode: string; contactEmail: string; logo: LogoFile | null };
  errors: FieldErrors;
  saveError: boolean;
  loading: boolean;
  onChange: (field: keyof Props['values'], value: string | LogoFile | null) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export function ClubSetupForm({ values, errors, saveError, loading, onChange, onBack, onSubmit }: Props) {
  const clubNameRef = useRef<TextInputInstance>(null);
  const cityRef = useRef<TextInputInstance>(null);
  const addressRef = useRef<TextInputInstance>(null);
  const postalRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    if (errors.clubName) clubNameRef.current?.focus();
    else if (errors.city) cityRef.current?.focus();
    else if (errors.address) addressRef.current?.focus();
    else if (errors.postalCode) postalRef.current?.focus();
    else if (errors.contactEmail) emailRef.current?.focus();
  }, [errors.clubName, errors.city, errors.address, errors.postalCode, errors.contactEmail]);

  return (
    <View style={styles.container}>
      <StepHeader title="Your club" />
      {saveError ? <StatusBanner tone="error" message="We could not save your club. Try again." actionLabel="Try again" onAction={onSubmit} /> : null}
      <View style={styles.fields}>
        <FormField label="Club name" value={values.clubName} onChangeText={(value) => onChange('clubName', value)} error={errors.clubName} inputRef={clubNameRef} returnKeyType="next" onSubmitEditing={() => cityRef.current?.focus()} />
        <FormField label="City" value={values.city} onChangeText={(value) => onChange('city', value)} error={errors.city} inputRef={cityRef} returnKeyType="next" onSubmitEditing={() => addressRef.current?.focus()} />
        <FormField label="Address" value={values.address} onChangeText={(value) => onChange('address', value)} error={errors.address} inputRef={addressRef} returnKeyType="next" onSubmitEditing={() => postalRef.current?.focus()} />
        <FormField label="Postal code" value={values.postalCode} onChangeText={(value) => onChange('postalCode', value.replace(/\D/g, '').slice(0, 5))} error={errors.postalCode} keyboardType="number-pad" maxLength={5} inputRef={postalRef} returnKeyType="next" onSubmitEditing={() => emailRef.current?.focus()} />
        <FormField label="Club contact email" value={values.contactEmail} onChangeText={(value) => onChange('contactEmail', value)} error={errors.contactEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} inputRef={emailRef} returnKeyType="done" />
        <ImagePickerField label="Logo (optional)" value={values.logo} onSelect={(value) => onChange('logo', value)} error={errors.logo} />
      </View>
      <FormActions primaryLabel="Finish setup" onPrimary={onSubmit} secondaryLabel="Back" onSecondary={onBack} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.xl }, fields: { gap: spacing.lg } });
