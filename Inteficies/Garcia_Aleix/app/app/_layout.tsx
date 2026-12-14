// Root layout: loads Roboto and keeps the onboarding draft for the whole app session.
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Roboto_400Regular, Roboto_500Medium, useFonts } from '@expo-google-fonts/roboto';
import { OnboardingDraftProvider } from '../src/state/OnboardingDraftProvider';
import { colors } from '../src/theme';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Roboto_400Regular, Roboto_500Medium });
  if (!fontsLoaded) return null;

  return (
    <OnboardingDraftProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surface } }} />
    </OnboardingDraftProvider>
  );
}
