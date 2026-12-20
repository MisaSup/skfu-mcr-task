import { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { captureRef } from 'react-native-view-shot';
import EmojiPicker from '../../components/EmojiPicker';
import EmojiSticker from '../../components/EmojiSticker';

export default function HomeScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<any>(null);
  const imageRef = useRef<View>(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const onSaveImage = async () => {
    try {
      const uri = await captureRef(imageRef, {
        format: 'png',
        quality: 1,
      });
      Alert.alert('Скриншот сохранён', uri);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <View ref={imageRef} collapsable={false} style={styles.imageContainer}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.image} />
        ) : (
          <Text style={styles.placeholder}>Выберите фото</Text>
        )}

        {selectedEmoji && (
          <EmojiSticker imageSize={120} stickerSource={selectedEmoji} />
        )}
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={pickImage}
      >
        <Text style={styles.buttonText}>Choose a photo</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => setIsModalVisible(true)}
      >
        <Text style={styles.buttonText}>Choose a sticker</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onSaveImage}
      >
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>

      <EmojiPicker
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSelect={(emoji) => {
          setSelectedEmoji(emoji);
          setIsModalVisible(false);
        }}
      />

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
  },
  imageContainer: {
    width: 300,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  placeholder: {
    color: '#fff',
    fontSize: 18,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});