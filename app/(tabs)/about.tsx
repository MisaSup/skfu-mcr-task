import { View, Text } from "react-native";
export default function About() {
  return (
    <View style={{ flex: 1, padding: 30, backgroundColor: "#25292e" }}>
      <Text style={{ color: "white", fontSize: 20 }}>
        StickerSmash — редактор фотографий со стикерами. Выберите фото или
        оставьте пример с корги.
      </Text>
    </View>
  );
}
