import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function Spinner() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#ffd33d" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});