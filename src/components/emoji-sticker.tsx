import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';

interface StickerOverlayProps {
  baseSize: number;
  source: ImageSource;
}

export function StickerOverlay({ baseSize, source }: StickerOverlayProps) {
  return (
    <View style={[styles.anchor, { width: baseSize, height: baseSize }]}>
      <Image source={source} style={styles.graphic} contentFit="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
    top: 24,
    left: 24,
  },
  graphic: {
    width: '100%',
    height: '100%',
  },
});
