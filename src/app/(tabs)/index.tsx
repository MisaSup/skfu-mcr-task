import { useState } from "react";
import { Image, StyleSheet, View, Pressable, Text } from "react-native";
import * as ImagePicker from "expo-image-picker";
import EmojiPicker from "../../components/EmojiPicker";
import EmojiList from "../../components/EmojiList";
import EmojiSticker from "../../components/EmojiSticker";

export default function HomeScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [sticker, setSticker] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      {image && <Image source={{ uri: image }} style={styles.image} />}
      {sticker && <EmojiSticker imageSize={80} stickerSource={sticker} />}

      <Pressable style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Choose a photo</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => setIsModalVisible(true)}>
        <Text style={styles.buttonText}>Use this photo</Text>
      </Pressable>

      <EmojiPicker
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
      >
        <EmojiList
          onSelect={(item) => {
            setSticker(item);
            setIsModalVisible(false);
          }}
        />
      </EmojiPicker>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  image: { width: 250, height: 250, borderRadius: 12 },
  button: {
    backgroundColor: "#2563eb", paddingVertical: 12, paddingHorizontal: 24,
    borderRadius: 8, marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});