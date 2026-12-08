import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import Spinner from '../../shared/ui/Spinner/Spinner';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleShowIp = async () => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const fetchedIp = await getIpApi();
      setIp(fetchedIp);
      setStatus('success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ошибочка сети!';
      setErrorMessage(`Ошибка: ${msg}`);
      setStatus('error');
    }
  };

  return (
    <View style={styles.viewer}>
      <View
        style={[
          styles.result,
          status === 'loading' && styles.resultLoading,
          status === 'success' && styles.resultSuccess,
          status === 'error' && styles.resultError,
        ]}
      >
        {status === 'loading' && <Spinner />}
        {status === 'idle' && (
          <Text style={styles.resultText}>IP ещё не загружен</Text>
        )}
        {status === 'success' && (
          <Text style={[styles.resultText, styles.successText]}>
            Ваш IP: {ip}
          </Text>
        )}
        {status === 'error' && (
          <Text style={[styles.resultText, styles.errorText]}>
            {errorMessage}
          </Text>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          status === 'loading' && styles.buttonDisabled,
          pressed && status !== 'loading' && styles.buttonPressed,
        ]}
        onPress={handleShowIp}
        disabled={status === 'loading'}
      >
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  viewer: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  result: {
    minHeight: 88,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  resultLoading: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  resultSuccess: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
  },
  resultError: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  resultText: {
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
    fontWeight: '500',
  },
  successText: {
    color: '#166534',
    fontSize: 18,
    fontWeight: '700',
  },
  errorText: {
    color: '#dc2626',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: '#1d4ed8',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
