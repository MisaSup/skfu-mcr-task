import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getIpApi } from '../entities/ip/api/getIpApi';
import Spinner from './Spinner';

type State = 'idle' | 'loading' | 'success' | 'error';

export default function IpViewer() {
  const [state, setState] = useState<State>('idle');
  const [ip, setIp] = useState<string>('');
  const [error, setError] = useState<string>('');

  const onPress = async () => {
    setState('loading');
    setError('');

    try {
      const result = await getIpApi();
      setIp(result);
      setState('success');
    } catch (e) {
      setError(
        e instanceof Error
          ? `Не удалось получить IP: ${e.message}`
          : 'Не удалось получить IP. Попробуйте позже.'
      );
      setState('error');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.result}>
        {state === 'loading' && <Spinner />}
        {state === 'idle' && <Text style={styles.text}>IP ещё не загружен</Text>}
        {state === 'success' && <Text style={styles.text}>{ip}</Text>}
        {state === 'error' && <Text style={styles.error}>{error}</Text>}
      </View>
      <Pressable style={styles.button} onPress={onPress} disabled={state === 'loading'}>
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
  },
  result: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  text: {
    color: '#f8fafc',
    fontSize: 20,
    fontVariant: ['tabular-nums'],
    textAlign: 'center',
  },
  error: {
    color: '#f97316',
    fontSize: 18,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#f97316',
    borderRadius: 16,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});