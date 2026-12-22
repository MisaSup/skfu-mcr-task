import { ScrollView, Text, View } from "react-native";
import { useState } from "react";
import Action from "../../components/Action";
import Preview from "../../components/Preview";
export default function Home() {
  const [ready, setReady] = useState(false);
  return (
    <ScrollView
      contentContainerStyle={{ alignItems: "center", padding: 20, gap: 16 }}
    >
      <Text style={{ color: "#006b75", fontSize: 20, fontWeight: "bold" }}>
        Моя открытка
      </Text>
      <View
        style={{
          width: "100%",
          maxWidth: 320,
          aspectRatio: 1,
          borderRadius: 24,
          overflow: "hidden",
        }}
      >
        <Preview />
      </View>
      <Action label="Выбрать фото" onPress={() => setReady(false)} />
      <Action label="Использовать фото" onPress={() => setReady(true)} />
      <Text>
        {ready
          ? "Выбран пример с корги"
          : "Выбор из галереи доступен на следующем этапе"}
      </Text>
    </ScrollView>
  );
}
