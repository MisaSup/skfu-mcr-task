import { View, ScrollView, Text, StyleSheet } from "react-native";
import { useState } from "react";
import Action from "../../components/Action";
import Preview from "../../components/Preview";
export default function Editor() {
  const [message, setMessage] = useState("");
  return (
    <ScrollView
      style={{ backgroundColor: "#25292e" }}
      contentContainerStyle={styles.page}
    >
      <View style={styles.frame}>
        <Preview />
      </View>
      <Action
        label="Выбрать фото"
        onPress={() => setMessage("Выбор фото появится на следующем этапе")}
      />
      <Action
        label="Использовать фото"
        onPress={() => setMessage("Фото выбрано")}
      />
      <Text style={{ color: "white" }}>{message}</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { alignItems: "center", gap: 16, padding: 16 },
  frame: {
    width: "100%",
    maxWidth: 320,
    aspectRatio: 3 / 4,
    borderRadius: 18,
    overflow: "hidden",
  },
});
