import { Image, StyleSheet, FlatList, Pressable } from "react-native";

const emojis = [
  require("../../assets/images/emoji1.png"),
  require("../../assets/images/emoji2.png"),
  require("../../assets/images/emoji3.png"),
  require("../../assets/images/emoji4.png"),
  require("../../assets/images/emoji5.png"),
  require("../../assets/images/emoji6.png"),
];
interface Props {
  onSelect: (image: any) => void;
}

export default function EmojiList({ onSelect }: Props) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={emojis}
      keyExtractor={(_, i) => i.toString()}
      renderItem={({ item }) => (
        <Pressable onPress={() => onSelect(item)}>
          <Image source={item} style={styles.emoji} />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  emoji: { width: 80, height: 80, marginHorizontal: 8 },
});