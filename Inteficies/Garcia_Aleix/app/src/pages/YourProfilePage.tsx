// S4, E5, E6
import { RefObject, useRef, useState } from 'react';
import { TextInputInstance, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { TextInput } from '../components/atoms/TextInput';
import { FormField } from '../components/molecules/FormField';
import { OnboardingStepForm } from '../components/organisms/OnboardingStepForm';
import { PageLayout } from '../components/templates/PageLayout';
import { api, ApiError } from '../services/api';
import { useOnboardingDraft } from '../state/OnboardingDraftProvider';
import { digitsOnly, isBlank, isMobileValid } from '../utils/validators';

const FIRST_NAME_ERROR = 'Enter your first name.';
const LAST_NAME_ERROR = 'Enter your last name.';
const PHONE_ERROR = 'Enter a 9-digit mobile phone number.';

type FieldName = 'firstName' | 'lastName' | 'phone';
type Errors = Partial<Record<FieldName, string>>;

export default function YourProfilePage() {
  const router = useRouter();
  const { draft, update } = useOnboardingDraft();
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const refs: Record<FieldName, RefObject<TextInputInstance | null>> = {
    firstName: useRef<TextInputInstance>(null),
    lastName: useRef<TextInputInstance>(null),
    phone: useRef<TextInputInstance>(null),
  };

  function clear(field: FieldName) {
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onContinue() {
    setBusy(true);
    try {
      await api.checkTimeLimit();
      const next: Errors = {};
      if (isBlank(draft.firstName)) next.firstName = FIRST_NAME_ERROR;
      if (isBlank(draft.lastName)) next.lastName = LAST_NAME_ERROR;
      if (draft.phone.length > 0 && !isMobileValid(draft.phone)) next.phone = PHONE_ERROR;
      setErrors(next);

      const first = (['firstName', 'lastName', 'phone'] as const).find((field) => next[field]);
      if (first) {
        refs[first].current?.focus();
        return;
      }
      await api.advanceStep('club');
      router.replace('/story-1/club');
    } catch (error) {
      if (error instanceof ApiError && error.code === 'EXPIRED') router.replace('/story-1/expired');
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageLayout
      actions={
        <View style={styles.row}>
          <Button label="Back" variant="outlined" style={styles.grow} onPress={() => router.replace('/story-1/password')} />
          <Button label="Continue" style={styles.grow} disabled={busy} onPress={onContinue} />
        </View>
      }
    >
      <OnboardingStepForm stepLabel="Step 2 of 3" title="Your profile">
        <FormField label="First name" errorText={errors.firstName}>
          <TextInput
            ref={refs.firstName}
            value={draft.firstName}
            onChangeText={(text) => {
              update({ firstName: text });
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
            value={draft.lastName}
            onChangeText={(text) => {
              update({ lastName: text });
              clear('lastName');
            }}
            autoComplete="family-name"
            invalid={errors.lastName !== undefined}
            accessibilityLabel="Last name"
            accessibilityHint={errors.lastName}
          />
        </FormField>
        <FormField label="Mobile phone (optional)" errorText={errors.phone}>
          <TextInput
            ref={refs.phone}
            value={draft.phone}
            onChangeText={(text) => {
              update({ phone: digitsOnly(text, 9) });
              clear('phone');
            }}
            keyboardType="number-pad"
            maxLength={9}
            invalid={errors.phone !== undefined}
            accessibilityLabel="Mobile phone"
            accessibilityHint={errors.phone}
          />
        </FormField>
      </OnboardingStepForm>
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, flex: 1 },
  grow: { flex: 1 },
});
