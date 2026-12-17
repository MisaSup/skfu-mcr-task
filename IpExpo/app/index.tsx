import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import IpViewer from '@/components/IpViewer';
import Spinner from '@/components/Spinner';
import { getIpApi } from '@/entities/ip/api/getIpApi';

export default function Index() {
  const [ip, setIp] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const onPress = async () => {
    setLoading(true);
    setError(null);
    setIp(null);

    try {
      const result = await getIpApi();
      setIp(result);
    } catch (e) {
      setError('Не удалось получить IP. Проверьте подключение к интернету.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Мой IP</Text>

      {loading ? <Spinner /> : <IpViewer ip={ip} error={error} />}

      <Pressable style={styles.button} onPress={onPress} disabled={loading}>
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#ffd33d',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 30,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#25292e',
  },
});