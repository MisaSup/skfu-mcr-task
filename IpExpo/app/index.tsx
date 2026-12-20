import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import IpViewer from '../components/IpViewer';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <IpViewer />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
});