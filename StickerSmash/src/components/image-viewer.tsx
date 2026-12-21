import { Image, type ImageSource } from 'expo-image';
import { StyleSheet } from 'react-native';

type Props = { imgSource: ImageSource; selectedImage?: string };

export default function ImageViewer({ imgSource, selectedImage }: Props) {
  return (
    <Image
      source={selectedImage ? { uri: selectedImage } : imgSource}
      style={styles.preview}
      contentFit="cover"
      accessible
      accessibilityLabel="Фото для стикеров"
    />
  );
}

const styles = StyleSheet.create({
  preview: { width: '100%', aspectRatio: 320 / 440, borderRadius: 18 },
});
