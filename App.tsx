import { useState } from 'react';
import { StyleSheet, Text, View, Pressable, ActivityIndicator } from 'react-native';

type IpResponse = {
  ip: string;
};

export default function App() {
  const [ip, setIp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchIp = async () => {
    setLoading(true);
    setError(null);
    setIp(null);

    try {
      const response = await fetch('https://api.ipify.org?format=json');
      if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status}`);
      }
      const data: IpResponse = await response.json();
      setIp(data.ip);
    } catch {
      setError('Не удалось загрузить IP. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мой IP-адрес</Text>

      <Pressable style={styles.button} onPress={fetchIp} disabled={loading}>
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>

      {loading && <ActivityIndicator size="large" color="#3a7bd5" style={styles.spinner} />}

      {ip && <Text style={styles.result}>Ваш IP: {ip}</Text>}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#3a7bd5',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  spinner: {
    marginTop: 16,
  },
  result: {
    marginTop: 16,
    fontSize: 18,
    color: '#333',
  },
  error: {
    marginTop: 16,
    fontSize: 16,
    color: '#d93025',
    textAlign: 'center',
  },
});
