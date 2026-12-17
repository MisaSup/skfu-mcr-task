import { StyleSheet, Text, View } from 'react-native';

type Props = {
  ip: string | null;
  error: string | null;
};

export default function IpViewer({ ip, error }: Props) {
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (ip) {
    return (
      <View style={styles.container}>
        <Text style={styles.ip}>{ip}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.placeholder}>Нажмите кнопку, чтобы узнать IP</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  ip: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  error: {
    fontSize: 16,
    color: '#ff6b6b',
    textAlign: 'center',
  },
  placeholder: {
    fontSize: 16,
    color: '#aaa',
  },
});