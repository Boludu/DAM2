import { useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OnboardingFlow } from './src/flows/OnboardingFlow';
import { UsersFlow } from './src/flows/UsersFlow';
import { AppHomeScreen } from './src/screens/AppHomeScreen';

type AppSection = 'home' | 'story-1' | 'story-2';

export default function App() {
  const [section, setSection] = useState<AppSection>('home');
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      {section === 'home' ? <AppHomeScreen onStory1={() => setSection('story-1')} onStory2={() => setSection('story-2')} /> : null}
      {section === 'story-1' ? <OnboardingFlow /> : null}
      {section === 'story-2' ? <UsersFlow /> : null}
    </SafeAreaProvider>
  );
}
