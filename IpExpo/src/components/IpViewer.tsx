import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getIpApi } from '../entities/ip/api/getIpApi';
import { Spinner } from './Spinner';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleFetchIp = async () => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const receivedIp = await getIpApi();
      setIp(receivedIp);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error
          ? `Не удалось получить IP: ${error.message}`
          : 'Произошла неизвестная ошибка при загрузке данных'
      );
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Мой IP</Text>

      <View
        style={[
          styles.resultBox,
          status === 'success' && styles.resultSuccess,
          status === 'error' && styles.resultError,
        ]}
      >
        {status === 'idle' && (
          <Text style={styles.placeholderText}>Нажмите кнопку ниже</Text>
        )}
        {status === 'loading' && <Spinner />}
        {status === 'success' && <Text style={styles.ipText}>{ip}</Text>}
        {status === 'error' && <Text style={styles.errorText}>{errorMessage}</Text>}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          status === 'loading' && styles.buttonDisabled,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleFetchIp}
        disabled={status === 'loading'}
      >
        <Text style={styles.buttonText}>
          {status === 'loading' ? 'Загрузка...' : 'Показать мой IP'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e293b',
    textAlign: 'center',
  },
  resultBox: {
    minHeight: 64,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultSuccess: {
    backgroundColor: '#dbeafe',
  },
  resultError: {
    backgroundColor: '#fee2e2',
  },
  placeholderText: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '500',
  },
  ipText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  errorText: {
    fontSize: 14,
    color: '#b91c1c',
    textAlign: 'center',
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonPressed: {
    backgroundColor: '#1d4ed8',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});