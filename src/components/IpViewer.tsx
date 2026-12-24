import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Spinner } from '@/components/Spinner';
import { getIpApi } from '@/entities/ip/api/getIpApi';

type RequestState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; ip: string }
  | { status: 'error'; message: string };

export function IpViewer() {
  const [state, setState] = useState<RequestState>({ status: 'idle' });

  const handleLoadIp = async () => {
    setState({ status: 'loading' });

    try {
      const ip = await getIpApi();
      setState({ status: 'success', ip });
    } catch {
      setState({
        status: 'error',
        message: 'Не удалось загрузить IP-адрес. Проверьте соединение и попробуйте снова.',
      });
    }
  };

  const isLoading = state.status === 'loading';

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        {state.status === 'loading' && <Spinner />}
        {state.status === 'idle' && <Text style={styles.placeholder}>IP ещё не загружен</Text>}
        {state.status === 'success' && <Text style={styles.ipText}>{state.ip}</Text>}
        {state.status === 'error' && <Text style={styles.errorText}>{state.message}</Text>}
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={isLoading}
        onPress={handleLoadIp}
        style={({ pressed }) => [
          styles.button,
          isLoading && styles.buttonDisabled,
          pressed && !isLoading && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>{isLoading ? 'Загрузка...' : 'Показать мой IP'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    gap: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    color: '#cbd5e1',
    fontSize: 18,
    textAlign: 'center',
  },
  ipText: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    letterSpacing: 0.8,
    textAlign: 'center',
  },
  errorText: {
    color: '#fb923c',
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 24,
  },
  button: {
    width: '100%',
    minHeight: 56,
    borderRadius: 16,
    backgroundColor: '#f97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
