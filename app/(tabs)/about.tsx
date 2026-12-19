import { Text, View } from 'react-native';

export default function About() {
  return (
    <View style={{ flex: 1, backgroundColor: '#11273a', padding: 24 }}>
      <Text style={{ color: '#91ebca', fontSize: 26 }}>StickerSmash</Text>
      <Text style={{ color: 'white', fontSize: 17, marginTop: 16 }}>
        Собери фотооткрытку из снимка и эмодзи. Для пробы подойдёт и фотография корги.
      </Text>
    </View>
  );
}
