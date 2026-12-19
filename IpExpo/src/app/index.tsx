import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IpViewer from '@/components/IpViewer';
import Spinner from '@/components/Spinner';
import { getIpApi } from '@/entities/ip/api/getIpApi';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Index() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onPress = async () => {
    setStatus('loading');
    setError(null);
    try {
      const result = await getIpApi();
      setIp(result);
      setStatus('success');
    } catch (e) {
      setError('Не удалось получить IP. Проверьте подключение к интернету.');
      setStatus('error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Мой IP</Text>
      <View style={styles.content}>
        {status === 'loading' && <Spinner />}
        {status === 'success' && <IpViewer ip={ip} />}
        {status === 'error' && <Text style={styles.error}>{error}</Text>}
        {status === 'idle' && <IpViewer ip={null} />}
      </View>
      <Pressable style={styles.button} onPress={onPress}>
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
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  content: {
    marginBottom: 30,
    minHeight: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#3a86ff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  error: {
    color: '#ff6b6b',
    fontSize: 16,
    textAlign: 'center',
  },
});