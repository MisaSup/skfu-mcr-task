import { StyleSheet, Text, View } from 'react-native';
import IpViewer from '../widgets/IpViewer/IpViewer';

export default function Index() {
  return (
    <View style={styles.app}>
      <Text style={styles.title}>Мой IP</Text>
      <IpViewer />
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 20,
  },
});
