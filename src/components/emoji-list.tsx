import { Image, type ImageSource } from 'expo-image';
import { FlatList, Pressable, StyleSheet } from 'react-native';

interface StickerGalleryProps {
  onPickSticker: (source: ImageSource) => void;
  onCloseSheet: () => void;
}

const STICKER_PACK: ImageSource[] = [
  require('@/assets/images/emoji1.png'),
  require('@/assets/images/emoji2.png'),
  require('@/assets/images/emoji3.png'),
  require('@/assets/images/emoji4.png'),
  require('@/assets/images/emoji5.png'),
  require('@/assets/images/emoji6.png'),
];

export function StickerGallery({ onPickSticker, onCloseSheet }: StickerGalleryProps) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={STICKER_PACK}
      keyExtractor={(_, idx) => `sticker-${idx}`}
      contentContainerStyle={styles.row}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="imagebutton"
          onPress={() => {
            onPickSticker(item);
            onCloseSheet();
          }}
        >
          <Image source={item} style={styles.thumb} contentFit="contain" />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 18,
  },
  thumb: {
    width: 92,
    height: 92,
  },
});
