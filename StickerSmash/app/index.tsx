import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import EmojiPicker from "../components/EmojiPicker";

export default function Index() {
  const [image, setImage] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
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

  return (
    <View style={styles.container}>
      <Text style={styles.title}>StickerSmash</Text>
      
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <Text style={styles.placeholder}>Фото не выбрано</Text>
      )}

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={pickImage}>
          <Text style={styles.buttonText}>Выбрать фото</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => setIsModalVisible(true)}>
          <Text style={styles.buttonText}>Эмодзи</Text>
        </TouchableOpacity>
      </View>

      <EmojiPicker isVisible={isModalVisible} onClose={() => setIsModalVisible(false)} onSelect={onEmojiSelect} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  placeholder: { fontSize: 16, color: "#999", marginBottom: 20 },
  image: { width: 200, height: 200, borderRadius: 10, marginBottom: 20 },
  buttonRow: { flexDirection: "row", gap: 10 },
  button: { backgroundColor: "#007bff", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16 },
});