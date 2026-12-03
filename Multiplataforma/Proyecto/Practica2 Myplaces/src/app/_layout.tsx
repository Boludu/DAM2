import { Stack } from 'expo-router';

import { PlacesProvider } from '../context/PlacesContext';

export default function Layout() {
  return (
    <PlacesProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#f7f4ed' },
          headerTintColor: '#234c3b',
          contentStyle: { backgroundColor: '#f7f4ed' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Buscador de lugares' }} />
        <Stack.Screen name="detall/[id]" options={{ title: 'Detalle' }} />
        <Stack.Screen name="afegir" options={{ title: 'Añadir lugar' }} />
        <Stack.Screen name="descobreix" options={{ title: 'Descubre' }} />
      </Stack>
    </PlacesProvider>
  );
}