import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function Spinner() {
  return (
    <View style={styles.spinner} accessibilityLabel="Загрузка">
      <ActivityIndicator size="large" color="#2563eb" />
    </View>
  );
}

const styles = StyleSheet.create({
  spinner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
