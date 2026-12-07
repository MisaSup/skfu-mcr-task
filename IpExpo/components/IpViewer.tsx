import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getIpApi } from '../entities/ip/api/getIpApi';
import Spinner from './Spinner';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string>('');

  const handlePress = async () => {
    setStatus('loading');

    try {
      const fetchedIp = await getIpApi();
      setIp(fetchedIp);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <View style={styles.ipViewer}>
      <View style={styles.result}>
        {status === 'loading' && <Spinner />}
        {status === 'idle' && (
          <Text style={styles.resultText}>IP ещё не загружен</Text>
        )}
        {status === 'success' && (
          <Text style={[styles.resultText, styles.resultSuccess]} selectable>
            {`Ваш IP: ${ip}`}
          </Text>
        )}
        {status === 'error' && (
          <Text style={[styles.resultText, styles.resultError]}>
            Не удалось загрузить IP. Попробуйте позже.
          </Text>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && ! (status === 'loading') && styles.buttonActive,
          status === 'loading' && styles.buttonDisabled,
        ]}
        onPress={handlePress}
        disabled={status === 'loading'}
      >
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ipViewer: {
    flex: 1,
    flexDirection: 'column',
    gap: 16,
    width: '100%',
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
    textAlign: 'center',
    fontSize: 20,
    fontVariant: ['tabular-nums'],
  },
  resultSuccess: {
    color: '#22c55e',
    fontWeight: '600',
  },
  resultError: {
    color: '#ef4444',
  },
  button: {
    width: '100%',
    minHeight: 56,
    borderRadius: 16,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonActive: {
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
