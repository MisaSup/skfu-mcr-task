import { useRef } from "react";
import { save } from "../../components/save";
import Sheet from "../../components/Sheet";
import Sticker from "../../components/Sticker";
import { useState } from "react";
import { Text, View, ScrollView, StyleSheet } from "react-native";
import { launchImageLibraryAsync } from "expo-image-picker";
import Preview from "../../components/Preview";
import Action from "../../components/Action";
export default function Editor() {
  const photo = useRef<View>(null);
  async function exportImage() {
    if (!photo.current) return;
    try {
      await save(photo.current);
      setNotice("Открытка сохранена");
    } catch {
      setNotice("Проверьте разрешение на сохранение фото");
    }
  }
  const [stickers, change] = useState<number[]>([]);
  const [visible, show] = useState(false);
  const [uri, setUri] = useState<string>();
  const [notice, setNotice] = useState("");
  async function choose() {
    try {
      const result = await launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
      });
      if (!result.canceled) {
        setUri(result.assets[0].uri);
        setNotice("");
      }
    } catch {
      setNotice("Не удалось открыть галерею");
    }
  }
  return (
    <ScrollView contentContainerStyle={styles.layout}>
      <Text style={styles.title}>Моя открытка</Text>
      <View ref={photo} collapsable={false} style={styles.photo}>
        <Preview uri={uri} />
        {stickers.map((item, index) => (
          <Sticker source={item} key={index} />
        ))}
      </View>
      <Action label="Выбрать фото" onPress={choose} />
      <Action label="Добавить стикер" onPress={() => show(true)} />
      <Action label="Сохранить" onPress={exportImage} />
      <Sheet
        visible={visible}
        close={() => show(false)}
        select={(src) => change((list) => [...list, src])}
      />
      {stickers.length > 0 && (
        <Action
          label="Убрать последний"
          onPress={() => change((list) => list.slice(0, -1))}
        />
      )}
      <Action
        label="Начать заново"
        onPress={() => {
          change([]);
          setUri(undefined);
          setNotice("");
        }}
      />
      <Text accessibilityLiveRegion="polite">{notice}</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  layout: { padding: 18, gap: 12, alignItems: "center" },
  title: { color: "#006b75", fontSize: 21, fontWeight: "700" },
  photo: {
    width: "100%",
    maxWidth: 320,
    aspectRatio: 1,
    borderRadius: 22,
    overflow: "hidden",
  },
});
