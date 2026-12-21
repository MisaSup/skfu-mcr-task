import { ActivityIndicator, StyleSheet, View } from 'react-native';

type Props = {
  color?: string;
};

export default function Spinner({ color = '#f97316' }: Props) {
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
