import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getIpApi } from '@/entities/ip/api/getIpApi';
import Spinner from '@/components/Spinner';

const ERROR_MESSAGE =
  'Не удалось загрузить IP-адрес. Проверьте подключение к интернету и попробуйте ещё раз.';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const onShowIpPress = async (): Promise<void> => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const nextIp: string = await getIpApi();
      setIp(nextIp);
      setStatus('success');
    } catch {
      setErrorMessage(ERROR_MESSAGE);
      setStatus('error');
    }
  };

  const isLoading = status === 'loading';

  const resultContent = () => {
    if (isLoading) {
      return <Spinner />;
    }

    if (status === 'success') {
      return <Text style={styles.resultText}>{ip}</Text>;
    }

    if (status === 'error') {
      return <Text style={[styles.resultText, styles.errorText]}>{errorMessage}</Text>;
    }

    return <Text style={styles.placeholderText}>IP ещё не загружен</Text>;
  };

  return (
    <View style={styles.container}>
      <View style={styles.result} accessibilityLiveRegion="polite" accessibilityRole="text">
        {resultContent()}
      </View>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && !isLoading && styles.buttonPressed]}
        onPress={onShowIpPress}
        disabled={isLoading}
        accessibilityRole="button"
        accessibilityLabel="Показать мой IP">
        <Text style={styles.buttonText}>{isLoading ? 'Загрузка…' : 'Показать мой IP'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    gap: 16,
  },
  result: {
    flex: 1,
    minHeight: 120,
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
  placeholderText: {
    color: '#f8fafc',
    fontSize: 20,
    opacity: 0.8,
    textAlign: 'center',
  },
  errorText: {
    color: '#f97316',
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
    width: '100%',
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#f97316',
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
