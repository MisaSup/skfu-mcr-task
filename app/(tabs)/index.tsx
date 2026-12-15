import { useRef } from "react";
import { savePhoto } from "../../components/savePhoto";
import Sheet from "../../components/Sheet";
import Sticker from "../../components/Sticker";
import { Image } from "expo-image";
import { View, StyleSheet, Text } from "react-native";
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import Action from "../../components/Action";
import Choice from "../../components/Choice";
const background = require("../../assets/images/background-image.png");
export default function Editor() {
  const [message, setMessage] = useState("");
  const photo = useRef<View>(null);
  async function save() {
    if (!photo.current) return;
    setMessage("Сохранение…");
    try {
      await savePhoto(photo.current);
      setMessage("Фото сохранено");
    } catch {
      setMessage("Не удалось сохранить фото. Проверьте доступ к медиатеке.");
    }
  }
  const [open, setOpen] = useState(false);
  const [sticker, setSticker] = useState<number>();
  const [uri, setUri] = useState<string>();
  const [editing, setEditing] = useState(false);
  async function choose() {
    setMessage("");
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 1,
      });
      if (!result.canceled) {
        setUri(result.assets[0].uri);
        setEditing(true);
      }
    } catch {
      setMessage("Не удалось открыть фото");
    }
  }
  return (
    <View style={styles.page}>
      <View ref={photo} collapsable={false} style={styles.photo}>
        <Image
          source={uri ?? background}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        {sticker != null && <Sticker key={String(sticker)} source={sticker} />}
      </View>
      {open && <Sheet close={() => setOpen(false)} select={setSticker} />}
      {message && (
        <Text accessibilityLiveRegion="polite" style={{ color: "white" }}>
          {message}
        </Text>
      )}
      {editing ? (
        <View style={styles.tools}>
          <Action
            label="Сброс"
            onPress={() => {
              setMessage("");
              setSticker(undefined);
              setUri(undefined);
              setEditing(false);
            }}
          />
          <Action label="Наклейка" onPress={() => setOpen(true)} />
          <Action label="Сохранить" onPress={save} />
        </View>
      ) : (
        <>
          <Choice label="Выбрать фото" onPress={choose} />
          <Action
            label="Использовать это фото"
            onPress={() => setEditing(true)}
          />
        </>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  tools: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  page: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#202530",
    padding: 16,
    gap: 12,
  },
  photo: {
    width: "100%",
    maxWidth: 320,
    height: "65%",
    maxHeight: 440,
    borderRadius: 20,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
});
