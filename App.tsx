import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.task}>EXPO-00</Text>
      <Text style={styles.title}>Привет, Expo!!!!</Text>
      <Text style={styles.author}>Илья Кириленко</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  task: {
    color: '#5EEAD4',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 12,
  },
  author: {
    color: '#CBD5E1',
    fontSize: 20,
    textAlign: 'center',
  },
});
