import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { FlatList } from 'react-native';
import { type ImageSource } from 'expo-image';
import EmojiSticker from './emoji-sticker';

type Props = {
  onSelect: (emoji: ImageSource) => void;
  onCloseModal: () => void;
};

export default function EmojiList({ onSelect, onCloseModal }: Props) {
  const [emoji] = useState<ImageSource[]>([
    require('@/assets/images/emoji1.png'),
    require('@/assets/images/emoji2.png'),
    require('@/assets/images/emoji3.png'),
    require('@/assets/images/emoji4.png'),
    require('@/assets/images/emoji5.png'),
    require('@/assets/images/emoji6.png'),
  ]);

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={emoji}
      contentContainerStyle={styles.listContainer}
      renderItem={({ item }) => (
        <EmojiSticker
          imageSize={24}
          stickerSource={item}
          onPress={() => {
            onSelect(item);
            onCloseModal();
          }}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
});
