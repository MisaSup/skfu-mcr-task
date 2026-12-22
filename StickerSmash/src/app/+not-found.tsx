import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <View style={styles.page}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={styles.message}>404 · Страница не найдена</Text>
      <Link href="/" replace style={styles.link}>Back to Home</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1, backgroundColor: '#25292e',
    alignItems: 'center', justifyContent: 'center',
  },
  message: { color: '#fff', fontSize: 20 },
  link: { color: '#ffd33d', padding: 18, fontSize: 18, textDecorationLine: 'underline' },
});
