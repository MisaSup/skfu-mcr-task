import { useRef } from "react";
import { save } from "../../components/save";
import Sheet from "../../components/Sheet";
import Sticker from "../../components/Sticker";
import * as Picker from "expo-image-picker";
import { View, ScrollView, Text, StyleSheet } from "react-native";
import { useState } from "react";
import Action from "../../components/Action";
import Preview from "../../components/Preview";
export default function Editor() {
  const frame = useRef<View>(null);
  async function download() {
    if (!frame.current) return;
    try {
      await save(frame.current);
      setMessage("Снимок сохранён");
    } catch {
      setMessage("Не удалось сохранить снимок. Проверьте доступ к фото.");
    }
  }
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false),
    [sticker, setSticker] = useState<number>();
  const [uri, setUri] = useState<string>();
  async function pick() {
    try {
      const result = await Picker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 1,
      });
      if (!result.canceled) {
        setUri(result.assets[0].uri);
        setMessage("");
      }
    } catch {
      setMessage("Не удалось открыть фото");
    }
  }
  return (
    <ScrollView
      style={{ backgroundColor: "#25292e" }}
      contentContainerStyle={styles.page}
    >
      <View ref={frame} collapsable={false} style={styles.frame}>
        <Preview uri={uri} />
        {sticker != null && <Sticker key={String(sticker)} source={sticker} />}
      </View>
      <Action label="Выбрать фото" onPress={pick} />
      <Action label="Добавить стикер" onPress={() => setVisible(true)} />
      <Action label="Сохранить" onPress={download} />
      <Sheet
        visible={visible}
        close={() => setVisible(false)}
        select={setSticker}
      />
      <Action
        label="Сбросить"
        onPress={() => {
          setSticker(undefined);
          setUri(undefined);
          setMessage("");
        }}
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
