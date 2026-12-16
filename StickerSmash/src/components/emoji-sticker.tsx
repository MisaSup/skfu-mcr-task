import { StyleSheet, Pressable, View } from 'react-native';
import { Image, type ImageSource } from 'expo-image';

type Props = {
  imageSize: number;
  stickerSource: ImageSource;
  onPress?: () => void;
};

export default function EmojiSticker({ imageSize, stickerSource, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.sticker, { width: imageSize, height: imageSize }]}>
      <Image source={stickerSource} style={styles.image} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sticker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});
