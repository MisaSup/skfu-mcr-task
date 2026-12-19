import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Spinner from '@/components/Spinner';
import { colors } from '@/constants/colors';
import { getIpApi } from '@/entities/ip/api/getIpApi';

const ERROR_MESSAGE =
  'Не удалось получить IP-адрес. Проверьте подключение к интернету и попробуйте ещё раз.';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string>('');

  const onShowIp = async () => {
    setStatus('loading');

    try {
      const result = await getIpApi();
      setIp(result);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const isLoading = status === 'loading';

  return (
    <View style={styles.viewer}>
      <View style={styles.result}>
        {status === 'idle' && <Text style={styles.resultText}>IP ещё не загружен</Text>}
        {status === 'loading' && <Spinner />}
        {status === 'success' && <Text style={styles.resultSuccess}>{ip}</Text>}
        {status === 'error' && (
          <Text style={[styles.resultText, styles.resultError]}>{ERROR_MESSAGE}</Text>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          isLoading && styles.buttonDisabled,
        ]}
        onPress={onShowIp}
        disabled={isLoading}>
        <Text style={styles.buttonLabel}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  viewer: {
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
    backgroundColor: colors.card,
  },
  resultText: {
    fontSize: 20,
    textAlign: 'center',
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  resultSuccess: {
    fontSize: 28,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.success,
    fontVariant: ['tabular-nums'],
  },
  resultError: {
    color: colors.accent,
  },
  button: {
    width: '100%',
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.accent,
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});