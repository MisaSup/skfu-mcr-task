import { Image, type ImageSource } from 'expo-image';
import { StyleSheet } from 'react-native';

type Props = { imgSource: ImageSource };

export default function ImageViewer({ imgSource }: Props) {
  return (
    <Image
      source={imgSource}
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
