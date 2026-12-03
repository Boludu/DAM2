import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function PlaceCard({ etiqueta, titulo, textoBoton, onPress }) {
  return (
    <View style={styles.tarjeta}>
      {!!etiqueta && <Text style={styles.etiqueta}>{etiqueta}</Text>}
      <Text style={styles.nombre}>{titulo}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${textoBoton}: ${titulo}`}
        onPress={onPress}
        style={({ pressed }) => [styles.boton, pressed && styles.pulsado]}
      >
        <Text style={styles.textoBoton}>{textoBoton}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    padding: 24,
    gap: 16,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dedfd4',
  },
  etiqueta: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: '#52644e' },
  nombre: { fontSize: 23, fontWeight: '600', color: '#24352b' },
  boton: { backgroundColor: '#234c3b', borderRadius: 10, padding: 14, minHeight: 48, alignItems: 'center' },
  pulsado: { opacity: 0.7 },
  textoBoton: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});