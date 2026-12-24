import { ActivityIndicator, StyleSheet, View } from 'react-native';

interface SpinnerProps {
  color?: string;
}

export function Spinner({ color = '#f97316' }: SpinnerProps) {
  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityLabel="Загрузка">
      <ActivityIndicator size="large" color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
