import { Image } from 'expo-image';
import { FlatList, Pressable, StyleSheet } from 'react-native';

const stickers: number[] = [
  require('@/assets/images/emoji1.png'),
  require('@/assets/images/emoji2.png'),
  require('@/assets/images/emoji3.png'),
  require('@/assets/images/emoji4.png'),
  require('@/assets/images/emoji5.png'),
  require('@/assets/images/emoji6.png'),
];

type Props = { onSelect: (source: number) => void };

export default function EmojiList({ onSelect }: Props) {
  return (
    <FlatList
      data={stickers}
      numColumns={3}
      keyExtractor={(_, index) => String(index)}
      renderItem={({ item, index }) => (
        <Pressable style={styles.cell} accessibilityRole="button"
          accessibilityLabel={`Sticker ${index + 1}`} onPress={() => onSelect(item)}>
          <Image source={item} style={styles.icon} contentFit="contain" />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  cell: { flex: 1, alignItems: 'center', paddingVertical: 9 },
  icon: { width: 62, height: 62 },
});
