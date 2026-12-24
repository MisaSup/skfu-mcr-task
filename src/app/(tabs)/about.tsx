import { Text, View, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>StickerSmash</Text>
      <Text style={styles.text}>
        Учебное приложение на React Native и Expo (Денис Бобров, ПМИ-б-о-25-1).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 10,
  },
  title: {
    color: '#ffd33d',
    fontSize: 22,
    fontWeight: '700',
  },
  text: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
  },
});
