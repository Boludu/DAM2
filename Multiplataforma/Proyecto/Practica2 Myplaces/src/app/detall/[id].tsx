import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { usePlaces } from '../../context/PlacesContext';

export default function Detall() {
  const { id } = useLocalSearchParams();
  const { lugares, eliminarLugar } = usePlaces();
  const lugar = lugares.find((l) => l.id === id);

  function volver() {
    // Un enlace directo puede abrir el detalle sin pasar por la home.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function eliminar() {
    eliminarLugar(id);
    volver();
  }

  return (
    <SafeAreaView style={styles.pantalla} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: lugar ? lugar.nombre : 'Lugar no encontrado' }} />
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.etiqueta}>{lugar ? lugar.categoria : 'NO DISPONIBLE'}</Text>
        <Text style={styles.titulo}>{lugar ? lugar.nombre : 'Lugar no encontrado'}</Text>
        <Text style={styles.descripcion}>
          {lugar
            ? lugar.descripcion || '(sin descripción)'
            : 'No existe un lugar con este identificador. Vuelve a la lista para elegir otro.'}
        </Text>

        {lugar && <Text style={styles.id}>ID: {lugar.id}</Text>}

        {lugar?.coords && (
          <Text style={styles.descripcion}>
            Coordenadas: {lugar.coords.latitude.toFixed(5)}, {lugar.coords.longitude.toFixed(5)}
          </Text>
        )}

        {lugar && (
          <Pressable
            accessibilityRole="button"
            onPress={eliminar}
            style={({ pressed }) => [styles.boton, styles.botonEliminar, pressed && styles.pulsado]}
          >
            <Text style={styles.textoBoton}>Eliminar lugar</Text>
          </Pressable>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={volver}
          style={({ pressed }) => [styles.boton, pressed && styles.pulsado]}
        >
          <Text style={styles.textoBoton}>Volver</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: {
    padding: 24,
    gap: 24,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  etiqueta: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: '#52644e' },
  titulo: { fontSize: 34, fontWeight: '700', color: '#234c3b' },
  descripcion: { fontSize: 19, lineHeight: 30, color: '#555b50' },
  id: { fontSize: 14, color: '#777' },
  boton: {
    backgroundColor: '#234c3b',
    borderRadius: 10,
    padding: 14,
    minHeight: 48,
    alignItems: 'center',
  },
  botonEliminar: { backgroundColor: '#a93226' },
  pulsado: { opacity: 0.7 },
  textoBoton: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});