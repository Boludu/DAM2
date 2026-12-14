// S3, E4
import { useRef, useState } from 'react';
import { TextInputInstance, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { TextInput } from '../components/atoms/TextInput';
import { FormField } from '../components/molecules/FormField';
import { OnboardingStepForm } from '../components/organisms/OnboardingStepForm';
import { PageLayout } from '../components/templates/PageLayout';
import owner from '../mocks/owner.json';
import { api, ApiError } from '../services/api';
import { useOnboardingDraft } from '../state/OnboardingDraftProvider';
import { isPasswordValid } from '../utils/validators';

const PASSWORD_RULES = 'Use at least 8 characters, with a letter and a number.';

export default function CreatePasswordPage() {
  const router = useRouter();
  const { draft, update } = useOnboardingDraft();
  const [passwordError, setPasswordError] = useState<string | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const passwordRef = useRef<TextInputInstance>(null);

  async function onContinue() {
    setBusy(true);
    try {
      await api.checkTimeLimit();
      if (!isPasswordValid(draft.password)) {
        setPasswordError(PASSWORD_RULES);
        passwordRef.current?.focus();
        return;
      }
      await api.advanceStep('profile');
      router.replace('/story-1/profile');
    } catch (error) {
      if (error instanceof ApiError && error.code === 'EXPIRED') router.replace('/story-1/expired');
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageLayout actions={<Button label="Continue" style={styles.grow} disabled={busy} onPress={onContinue} />}>
      <OnboardingStepForm stepLabel="Step 1 of 3" title="Create your password">
        <FormField label="Email">
          <TextInput value={owner.email} readOnly accessibilityLabel="Email" />
        </FormField>
        <FormField label="Password" helperText={PASSWORD_RULES} errorText={passwordError}>
          <TextInput
            ref={passwordRef}
            value={draft.password}
            onChangeText={(text) => {
              update({ password: text });
              setPasswordError(undefined);
            }}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            invalid={passwordError !== undefined}
            accessibilityLabel="Password"
            accessibilityHint={passwordError}
          />
        </FormField>
      </OnboardingStepForm>
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  grow: { flex: 1 },
});
