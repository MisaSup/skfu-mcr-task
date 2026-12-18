import { Text, View } from 'react-native';

export default function About() {
  return (
    <View style={{ flex: 1, backgroundColor: '#25292e', padding: 24 }}>
      <Text style={{ color: '#ffd33d', fontSize: 26 }}>StickerSmash</Text>
      <Text style={{ color: 'white', fontSize: 17, marginTop: 16 }}>
        Редактор фотографий с наклейками. Можно взять снимок из галереи или попробовать на примере.
      </Text>
    </View>
  );
}
