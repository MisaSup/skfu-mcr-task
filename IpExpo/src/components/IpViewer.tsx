import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Spinner from '@/components/Spinner';
import { getIpApi } from '@/entities/ip/api/getIpApi';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string>('');

  const showIp = async () => {
    setStatus('loading');

    try {
      const result = await getIpApi();
      setIp(result);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const renderResult = () => {
    switch (status) {
      case 'loading':
        return <Spinner />;
      case 'success':
        return <Text style={styles.resultText}>{ip}</Text>;
      case 'error':
        return (
          <Text style={[styles.resultText, styles.errorText]}>
            Не удалось получить IP. Проверьте подключение к интернету и попробуйте ещё раз
          </Text>
        );
      default:
        return <Text style={styles.resultText}>IP ещё не загружен</Text>;
    }
  };

  const isLoading = status === 'loading';

  return (
    <View style={styles.container}>
      <View style={styles.result}>{renderResult()}</View>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          isLoading && styles.buttonDisabled,
        ]}
        onPress={showIp}
        disabled={isLoading}>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#1e293b',
  },
  resultText: {
    color: '#f8fafc',
    fontSize: 20,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  errorText: {
    color: '#f97316',
  },
  button: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#f97316',
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
