import { router } from 'expo-router';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import NetworkBanner from '../components/NetworkBanner';
import PlaceCard from '../components/PlaceCard';
import { usePlaces } from '../context/PlacesContext';

export default function Home() {
  const { lugares, cargado } = usePlaces();

  if (!cargado) {
    return <ActivityIndicator size="large" style={{ marginTop: 60 }} />;
  }

  return (
    <SafeAreaView style={styles.pantalla} edges={['bottom', 'left', 'right']}>
      <FlatList
        data={lugares}
        keyExtractor={(lugar) => lugar.id}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View style={styles.introduccion}>
            <NetworkBanner />
            <Text style={styles.etiqueta}>EXPLORA LA CIUDAD</Text>
            <Text style={styles.titulo}>Tu próxima parada</Text>
            <Text style={styles.descripcion}>Elige un lugar y descubre qué lo hace especial.</Text>
            <Button title="Añadir lugar" color="#234c3b" onPress={() => router.push('/afegir')} />
            <Button title="Descubre" color="#234c3b" onPress={() => router.push('/descobreix')} />
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.vacio}>Todavía no tienes ningún lugar. ¡Añade el primero!</Text>
        }
        renderItem={({ item: lugar }) => (
          <PlaceCard
            etiqueta={lugar.categoria}
            titulo={lugar.nombre}
            textoBoton="Ver lugar"
            onPress={() => router.push({ pathname: '/detall/[id]', params: { id: lugar.id } })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  lista: { padding: 24, gap: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
  introduccion: { gap: 12, marginBottom: 12 },
  etiqueta: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: '#52644e' },
  titulo: { fontSize: 34, fontWeight: '700', color: '#234c3b' },
  descripcion: { fontSize: 17, lineHeight: 26, color: '#555b50' },
  vacio: { textAlign: 'center', color: '#777', marginTop: 24, fontSize: 16 },
});