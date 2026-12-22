import { Image, StyleSheet } from "react-native";

interface Props {
  imageSize: number;
  stickerSource: any;
}

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
  return (
    <Image
      source={stickerSource}
      style={[styles.sticker, { width: imageSize, height: imageSize }]}
    />
  );
}

const styles = StyleSheet.create({
  sticker: {
    position: "absolute",
    top: 20,
    left: 40,
  },
});