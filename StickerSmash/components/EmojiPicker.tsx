import { Modal, View, Text, Pressable, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type Props = {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (emoji: string) => void;
};

export default function EmojiPicker({ isVisible, onClose, onSelect }: Props) {
  return (
    <Modal visible={isVisible} animationType="slide" transparent={true}>
      <View style={styles.modalContent}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Выбери эмодзи</Text>
          <Pressable onPress={onClose}>
            <MaterialIcons name="close" color="#fff" size={22} />
          </Pressable>
        </View>
        <View style={styles.emojiContainer}>
          {["😀", "😍", "🔥", "👍", "🎉"].map((emoji) => (
            <Pressable key={emoji} onPress={() => onSelect(emoji)}>
              <Text style={styles.emoji}>{emoji}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContent: { height: "25%", width: "100%", backgroundColor: "#25292e", borderTopRightRadius: 18, borderTopLeftRadius: 18, position: "absolute", bottom: 0 },
  titleContainer: { height: "16%", backgroundColor: "#464C55", borderTopRightRadius: 10, borderTopLeftRadius: 10, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { color: "#fff", fontSize: 16 },
  emojiContainer: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", flex: 1 },
  emoji: { fontSize: 40 },
});