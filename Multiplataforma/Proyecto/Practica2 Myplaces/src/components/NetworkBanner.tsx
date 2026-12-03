import { useNetInfo } from '@react-native-community/netinfo';
import { StyleSheet, Text } from 'react-native';

export default function NetworkBanner() {
  const net = useNetInfo();
  const sinConexion = net.isConnected === false;

  return (
    <Text style={[styles.banner, { backgroundColor: sinConexion ? '#b03a2e' : '#2e7d4f' }]}>
      {sinConexion ? 'Sin conexión' : `Conectado (${net.type})`}
    </Text>
  );
}

const styles = StyleSheet.create({
  banner: { color: '#fff', textAlign: 'center', padding: 8, borderRadius: 8, overflow: 'hidden' },
});