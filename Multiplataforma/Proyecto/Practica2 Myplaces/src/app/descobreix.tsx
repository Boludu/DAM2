import { useNetInfo } from '@react-native-community/netinfo';
import { useState } from 'react';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

import NetworkBanner from '../components/NetworkBanner';
import PlaceCard from '../components/PlaceCard';
import { usePlaces } from '../context/PlacesContext';

export default function Descobreix() {
  const net = useNetInfo();
  const { anadirLugar } = usePlaces();
  const [consulta, setConsulta] = useState('');
  const [resultados, setResultados] = useState(null); // null = todavía no se ha buscado
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');

  async function buscar() {
    if (consulta.trim() === '') return;
    if (net.isConnected === false) {
      setError('No hay conexión. Inténtalo de nuevo cuando vuelvas a tener red.');
      return;
    }
    setCargando(true);
    setError('');
    setAviso('');
    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(consulta)}&count=10`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const datos = await res.json();
      setResultados(datos.results || []); // sin resultados, la API no incluye "results"
    } catch (e) {
      setError('Error de red: ' + e.message);
      setResultados(null);
    } finally {
      setCargando(false);
    }
  }

  function guardar(item) {
    anadirLugar(item.name, [item.admin1, item.country].filter(Boolean).join(', '), 'Descubierto', {
      latitude: item.latitude,
      longitude: item.longitude,
    });
    setAviso(`"${item.name}" guardado en tu lista.`);
  }

  return (
    <View style={styles.contenedor}>
      <NetworkBanner />
      <TextInput style={styles.input} placeholder="Busca un lugar (ej: Palma)" value={consulta} onChangeText={setConsulta} />
      <Button title="Buscar" color="#234c3b" onPress={buscar} />

      {cargando && <ActivityIndicator size="large" />}
      {!!error && <Text style={styles.error}>{error}</Text>}
      {!!aviso && <Text style={styles.ok}>{aviso}</Text>}
      {!cargando && !error && resultados && resultados.length === 0 && (
        <Text style={styles.vacio}>No se han encontrado resultados.</Text>
      )}

      <FlatList
        data={resultados || []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <PlaceCard
            etiqueta={[item.admin1, item.country].filter(Boolean).join(', ')}
            titulo={item.name}
            textoBoton="Guardar en mis lugares"
            onPress={() => guardar(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: 24, gap: 12, width: '100%', maxWidth: 640, alignSelf: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, backgroundColor: '#fff' },
  error: { color: '#b03a2e', textAlign: 'center' },
  ok: { color: '#2e7d4f', textAlign: 'center' },
  vacio: { textAlign: 'center', color: '#777' },
});