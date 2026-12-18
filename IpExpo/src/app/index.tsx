import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IpViewer, type RequestStatus } from '../components/IpViewer';
import { getIpApi } from '../entities/ip/api/getIpApi';

export default function Index() {
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [ip, setIp] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleLoadIp = async () => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const currentIp = await getIpApi();
      setIp(currentIp);
      setStatus('success');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Не удалось получить IP. Проверьте подключение к интернету и попробуйте снова.';
      setErrorMessage(message);
      setStatus('error');
    }
  };

  const isLoading = status === 'loading';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Мой IP</Text>

        <IpViewer status={status} ip={ip} errorMessage={errorMessage} />

        <Pressable
          style={({ pressed }) => [
            styles.button,
            isLoading && styles.buttonDisabled,
            pressed && !isLoading && styles.buttonPressed,
          ]}
          onPress={handleLoadIp}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Загрузка...' : 'Показать мой IP'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0f172a',
  },
  button: {
    width: '100%',
    maxWidth: 360,
    paddingVertical: 15,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: '#1d4ed8',
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});