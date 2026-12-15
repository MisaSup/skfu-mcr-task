import { Text, View } from "react-native";
export default function About() {
  return (
    <View style={{ flex: 1, backgroundColor: "#202530", padding: 24 }}>
      <Text style={{ color: "white", fontSize: 18 }}>
        StickerSmash · Фоторедактор с наклейками. Выберите своё фото или
        оставьте предложенное.
      </Text>
    </View>
  );
}
