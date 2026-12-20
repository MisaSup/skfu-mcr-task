import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Spinner from './Spinner';
import { getIpApi } from '../entities/ip/api/getIpApi';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string>('');
  const [error, setError] = useState<string>('');

  const onPress = async () => {
    setStatus('loading');
    setError('');
    try {
      const data = await getIpApi();
      setIp(data.ip);
      setStatus('success');
    } catch (e) {
      setError('Не удалось загрузить IP. Попробуйте позже.');
      setStatus('error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мой IP</Text>

      <View style={styles.result}>
        {status === 'idle' && <Text style={styles.placeholder}>IP ещё не загружен</Text>}
        {status === 'loading' && <Spinner />}
        {status === 'success' && <Text style={styles.ip}>{ip}</Text>}
        {status === 'error' && <Text style={styles.error}>{error}</Text>}
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onPress}
        disabled={status === 'loading'}
      >
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 16,
    gap: 16,
  },
  title: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  result: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 24,
  },
  placeholder: {
    color: '#94a3b8',
    fontSize: 16,
  },
  ip: {
    color: '#4ade80',
    fontSize: 28,
    fontWeight: '600',
  },
  error: {
    color: '#f87171',
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#f97316',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});