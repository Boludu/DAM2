import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

import { usePlaces } from '../context/PlacesContext';

export default function Afegir() {
  const { anadirLugar } = usePlaces();
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [error, setError] = useState('');
  const [coords, setCoords] = useState(null);
  const [mensajeUbicacion, setMensajeUbicacion] = useState('');

  function guardar() {
    if (nombre.trim() === '') {
      setError('El nombre no puede estar vacío.');
      return;
    }
    anadirLugar(nombre, descripcion, 'Personal', coords);
    router.back();
  }

  async function usarUbicacion() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setMensajeUbicacion('Permiso de ubicación denegado. Puedes seguir usando la app sin ubicación.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({});
      setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      setMensajeUbicacion('');
    } catch (e) {
      setMensajeUbicacion('No se pudo obtener la ubicación.');
    }
  }

  return (
    <View style={styles.contenedor}>
      <TextInput
        style={styles.input}
        placeholder="Nombre (obligatorio)"
        value={nombre}
        onChangeText={(t) => { setNombre(t); setError(''); }}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
      <TextInput
        style={[styles.input, { height: 90 }]}
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />
      <Button title="Utilizar mi ubicación" color="#234c3b" onPress={usarUbicacion} />
      {coords && (
        <Text>Lat: {coords.latitude.toFixed(5)} | Lon: {coords.longitude.toFixed(5)}</Text>
      )}
      {!!mensajeUbicacion && <Text style={styles.error}>{mensajeUbicacion}</Text>}
      <Button title="Guardar" color="#234c3b" onPress={guardar} />
      <Button title="Volver a la lista" color="gray" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { padding: 24, gap: 14, width: '100%', maxWidth: 640, alignSelf: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, backgroundColor: '#fff' },
  error: { color: '#b03a2e' },
});