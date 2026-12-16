import { useState, useRef } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import { captureRef } from "react-native-view-shot";
import EmojiPicker from "../components/EmojiPicker";
import EmojiSticker from "../components/EmojiSticker";

export default function Index() {
  const imageRef = useRef<View>(null);
  const [image, setImage] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions({
    granularPermissions: ["photo"],
  });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const onEmojiSelect = (emoji: string) => {
    setSelectedEmoji(emoji);
    setIsModalVisible(false);
  };

  const onSaveImageAsync = async () => {
    if (Platform.OS !== "web") {
      if (permissionResponse?.granted === false) {
        await requestPermission();
      }
    }

    try {
      const localUri = await captureRef(imageRef, {
        height: 440,
        quality: 1,
      });

      if (Platform.OS === "web") {
        const link = document.createElement("a");
        link.href = localUri;
        link.download = "stickersmash.png";
        link.click();
        return;
      }

      await MediaLibrary.saveToLibraryAsync(localUri);
      alert("Скриншот сохранён в медиатеку!");
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>StickerSmash</Text>

      <View ref={imageRef} collapsable={false} style={styles.canvas}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={styles.placeholder}>Фото не выбрано</Text>
        )}

        {selectedEmoji && (
          <EmojiSticker imageSize={40} stickerSource={selectedEmoji} />
        )}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={pickImage}>
          <Text style={styles.buttonText}>Выбрать фото</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => setIsModalVisible(true)}>
          <Text style={styles.buttonText}>Эмодзи</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={onSaveImageAsync}>
          <Text style={styles.buttonText}>Сохранить</Text>
        </TouchableOpacity>
      </View>

      <EmojiPicker
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSelect={onEmojiSelect}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  placeholder: { fontSize: 16, color: "#999", marginBottom: 20 },
  canvas: { width: 300, height: 300, justifyContent: "center", alignItems: "center", marginBottom: 20 },
  image: { width: 300, height: 300, borderRadius: 10 },
  buttonRow: { flexDirection: "row", gap: 10 },
  button: { backgroundColor: "#007bff", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16 },
});
