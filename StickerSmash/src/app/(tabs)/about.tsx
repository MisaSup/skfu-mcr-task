import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.name}>StickerSmash</Text>
      <Text style={styles.description}>
        Приложение для создания фотографий со стикерами.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1, backgroundColor: '#25292e',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  name: { color: '#ffd33d', fontSize: 30, fontWeight: '700' },
  description: {
    color: '#fff', fontSize: 17, lineHeight: 25,
    maxWidth: 320, marginTop: 12, textAlign: 'center',
  },
});
