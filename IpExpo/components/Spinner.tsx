import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function Spinner() {
  return (
    <View style={styles.spinner} accessibilityLabel="Загрузка">
      <ActivityIndicator size="large" color="#38bdf8" />
    </View>
  );
}

const styles = StyleSheet.create({
  spinner: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
