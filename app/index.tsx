import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { getIpApi } from '../entities/ip/api/getIpApi';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [ip, setIp] = useState('');
  const [error, setError] = useState(false);

  async function showIp() {
    setLoading(true);
    setError(false);
    try {
      setIp(await getIpApi());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.page}>
      <Text style={{ letterSpacing: 3 }}>СЕТЬ / 01</Text>
      <Text style={styles.title}>Мой IP</Text>
      <Text>Внешний адрес подключения</Text>
      <View style={styles.result} accessibilityLiveRegion="polite">
        {loading ? <ActivityIndicator size="large" color="#07665b" /> :
          <Text selectable style={[styles.text, error && styles.error]}>
            {error ? 'Не удалось получить IP. Проверьте соединение и попробуйте ещё раз.' : ip || 'IP ещё не загружен'}
          </Text>}
      </View>
      <Pressable accessibilityRole="button" disabled={loading} onPress={showIp}
        style={({ pressed }) => [styles.button, (pressed || loading) && { opacity: 0.6 }]}>
        <Text style={styles.label}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#edf4f2', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 20 },
  title: { color: '#132f39', fontSize: 32, fontWeight: '700' },
  result: { width: '100%', maxWidth: 360, minHeight: 116, backgroundColor: '#ffffff', borderRadius: 16, padding: 16, justifyContent: 'center' },
  text: { color: '#132f39', fontSize: 21, textAlign: 'center' },
  error: { color: '#ac3441', fontSize: 16 },
  button: { backgroundColor: '#07665b', borderRadius: 14, padding: 16, width: '100%', maxWidth: 360 },
  label: { color: 'white', textAlign: 'center', fontWeight: '700', fontSize: 17 }
});
