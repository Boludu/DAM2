// S5, E7, E8, E9, E10, E11, E12
import { useRef, useState } from 'react';
import { Image, StyleSheet, TextInputInstance, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Banner } from '../components/molecules/Banner';
import { Button } from '../components/atoms/Button';
import { Text } from '../components/atoms/Text';
import { TextInput } from '../components/atoms/TextInput';
import { FormField } from '../components/molecules/FormField';
import { OnboardingStepForm } from '../components/organisms/OnboardingStepForm';
import { PageLayout } from '../components/templates/PageLayout';
import { colors, radius, spacing } from '../theme';
import { api, ApiError } from '../services/api';
import { useOnboardingDraft } from '../state/OnboardingDraftProvider';
import {
  isBlank,
  isEmail,
  isFileSizeOk,
  isJpgOrPng,
  isPostalCode,
  digitsOnly,
} from '../utils/validators';

const REQUIRED = 'This field is required.';
const POSTAL_ERROR = 'Enter a 5-digit postal code.';
const EMAIL_ERROR = 'Enter a valid email address.';
const LOGO_SIZE_ERROR = 'The logo must be smaller than 2 MB.';
const LOGO_TYPE_ERROR = 'The logo must be a JPG or PNG image.';
const SAVE_ERROR = 'We could not save your club. Try again.';

type FieldName = 'clubName' | 'city' | 'address' | 'postalCode' | 'contactEmail';
type Errors = Partial<Record<FieldName, string>>;
const ORDER: FieldName[] = ['clubName', 'city', 'address', 'postalCode', 'contactEmail'];

export default function YourClubPage() {
  const router = useRouter();
  const { draft, update } = useOnboardingDraft();
  const [errors, setErrors] = useState<Errors>({});
  const [logoErrors, setLogoErrors] = useState<string[]>([]);
  const [saveFailed, setSaveFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  const clubNameRef = useRef<TextInputInstance>(null);
  const cityRef = useRef<TextInputInstance>(null);
  const addressRef = useRef<TextInputInstance>(null);
  const postalCodeRef = useRef<TextInputInstance>(null);
  const contactEmailRef = useRef<TextInputInstance>(null);
  const refs = { clubName: clubNameRef, city: cityRef, address: addressRef, postalCode: postalCodeRef, contactEmail: contactEmailRef };

  function clear(field: FieldName) {
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function pickLogo() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 });
    if (result.canceled) return;

    const asset = result.assets[0];
    const name = asset.fileName ?? asset.uri.split('/').pop() ?? 'logo';
    const problems: string[] = [];
    if (!isFileSizeOk(asset.fileSize ?? null)) problems.push(LOGO_SIZE_ERROR);
    if (!isJpgOrPng(asset.mimeType ?? null, name)) problems.push(LOGO_TYPE_ERROR);

    if (problems.length > 0) {
      // The file is not kept: the previous logo (if any) is removed too.
      setLogoErrors(problems);
      update({ logo: null });
      return;
    }
    setLogoErrors([]);
    update({ logo: { uri: asset.uri, name } });
  }

  async function onFinish() {
    setBusy(true);
    try {
      await api.checkTimeLimit();
      const next: Errors = {};
      if (isBlank(draft.clubName)) next.clubName = REQUIRED;
      if (isBlank(draft.city)) next.city = REQUIRED;
      if (isBlank(draft.address)) next.address = REQUIRED;
      if (!isPostalCode(draft.postalCode)) next.postalCode = POSTAL_ERROR;
      if (!isEmail(draft.contactEmail)) next.contactEmail = EMAIL_ERROR;
      setErrors(next);

      const first = ORDER.find((field) => next[field]);
      if (first) {
        refs[first].current?.focus();
        return;
      }

      setSaveFailed(false);
      await api.finishSetup({
        clubName: draft.clubName.trim(),
        city: draft.city.trim(),
        address: draft.address.trim(),
        postalCode: draft.postalCode,
        contactEmail: draft.contactEmail.trim(),
        logoUri: draft.logo?.uri ?? null,
      });
      router.replace('/story-1/ready');
    } catch (error) {
      if (error instanceof ApiError && error.code === 'EXPIRED') router.replace('/story-1/expired');
      else setSaveFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const banner = saveFailed ? (
    <Banner variant="error" message={SAVE_ERROR}>
      <Button label="Try again" variant="tonal" disabled={busy} onPress={onFinish} />
    </Banner>
  ) : undefined;

  return (
    <PageLayout
      actions={
        <View style={styles.row}>
          <Button label="Back" variant="outlined" style={styles.grow} onPress={() => router.replace('/story-1/profile')} />
          <Button label="Finish setup" style={styles.grow} disabled={busy} onPress={onFinish} />
        </View>
      }
    >
      <OnboardingStepForm stepLabel="Step 3 of 3" title="Your club" banner={banner}>
        <FormField label="Club name" errorText={errors.clubName}>
          <TextInput
            ref={clubNameRef}
            value={draft.clubName}
            onChangeText={(text) => {
              update({ clubName: text });
              clear('clubName');
            }}
            invalid={errors.clubName !== undefined}
            accessibilityLabel="Club name"
            accessibilityHint={errors.clubName}
          />
        </FormField>
        <FormField label="City" errorText={errors.city}>
          <TextInput
            ref={cityRef}
            value={draft.city}
            onChangeText={(text) => {
              update({ city: text });
              clear('city');
            }}
            invalid={errors.city !== undefined}
            accessibilityLabel="City"
            accessibilityHint={errors.city}
          />
        </FormField>
        <FormField label="Address" errorText={errors.address}>
          <TextInput
            ref={addressRef}
            value={draft.address}
            onChangeText={(text) => {
              update({ address: text });
              clear('address');
            }}
            invalid={errors.address !== undefined}
            accessibilityLabel="Address"
            accessibilityHint={errors.address}
          />
        </FormField>
        <FormField label="Postal code" errorText={errors.postalCode}>
          <TextInput
            ref={postalCodeRef}
            value={draft.postalCode}
            onChangeText={(text) => {
              update({ postalCode: digitsOnly(text, 5) });
              clear('postalCode');
            }}
            keyboardType="number-pad"
            maxLength={5}
            invalid={errors.postalCode !== undefined}
            accessibilityLabel="Postal code"
            accessibilityHint={errors.postalCode}
          />
        </FormField>
        <FormField label="Club contact email" errorText={errors.contactEmail}>
          <TextInput
            ref={contactEmailRef}
            value={draft.contactEmail}
            onChangeText={(text) => {
              update({ contactEmail: text });
              clear('contactEmail');
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            invalid={errors.contactEmail !== undefined}
            accessibilityLabel="Club contact email"
            accessibilityHint={errors.contactEmail}
          />
        </FormField>
        <FormField label="Logo (optional)">
          <View style={styles.logoRow}>
            {draft.logo ? (
              <Image source={{ uri: draft.logo.uri }} style={styles.logo} accessibilityLabel="Club logo" />
            ) : (
              <View style={styles.logoEmpty} />
            )}
            <Button label="Choose logo" variant="outlined" onPress={pickLogo} />
          </View>
          {logoErrors.map((message) => (
            <Text key={message} variant="body-sm" color={colors.error} accessibilityLiveRegion="polite">
              {message}
            </Text>
          ))}
        </FormField>
      </OnboardingStepForm>
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm, flex: 1 },
  grow: { flex: 1 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  logo: { width: 64, height: 64, borderRadius: radius.xs },
  logoEmpty: {
    width: 64,
    height: 64,
    borderRadius: radius.xs,
    borderWidth: 1,
    borderColor: colors.outline,
  },
});

