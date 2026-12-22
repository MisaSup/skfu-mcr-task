import { useState, useRef } from "react";
import { Image, StyleSheet, View, Pressable, Text, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { captureRef } from "react-native-view-shot";
import * as MediaLibrary from "expo-media-library";
import EmojiPicker from "../../components/EmojiPicker";
import EmojiList from "../../components/EmojiList";
import EmojiSticker from "../../components/EmojiSticker";

export default function HomeScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [sticker, setSticker] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const imageRef = useRef<View>(null);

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

  const onSaveImageAsync = async () => {
  try {
    const localUri = await captureRef(imageRef, {
      quality: 1,
      result: "data-uri",
    });

    if (Platform.OS === "web") {
      const link = document.createElement("a");
      link.href = localUri;
      link.download = "sticker-smash.png";
      link.click();
    } else {
      await MediaLibrary.saveToLibraryAsync(localUri);
      alert("Сохранено в галерею!");
    }
  } catch (e) {
    console.log(e);
  }
};

  return (
    <View style={styles.container}>
      <View ref={imageRef} collapsable={false} style={styles.imageContainer}>
        {image && <Image source={{ uri: image }} style={styles.image} />}
        {sticker && <EmojiSticker imageSize={80} stickerSource={sticker} />}
      </View>

      <Pressable style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Choose a photo</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => setIsModalVisible(true)}>
        <Text style={styles.buttonText}>Use this photo</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={onSaveImageAsync}>
        <Text style={styles.buttonText}>Save</Text>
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
  imageContainer: { width: 250, height: 250, borderRadius: 12, overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  button: {
    backgroundColor: "#2563eb", paddingVertical: 12, paddingHorizontal: 24,
    borderRadius: 8, marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});