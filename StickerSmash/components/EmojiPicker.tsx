import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

type Props = {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (emoji: any) => void;
};

const emojis = [
  require('../assets/images/emoji1.png'),
  require('../assets/images/emoji2.png'),
  require('../assets/images/emoji3.png'),
  require('../assets/images/emoji4.png'),
  require('../assets/images/emoji5.png'),
  require('../assets/images/emoji6.png'),
];

export default function EmojiPicker({ isVisible, onClose, onSelect }: Props) {
  return (
    <Modal visible={isVisible} transparent animationType="slide">
      <View style={styles.modalContent}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Choose a sticker</Text>
          <Pressable onPress={onClose}>
            <Text style={styles.close}>✕</Text>
          </Pressable>
        </View>
        <View style={styles.emojiList}>
          {emojis.map((emoji, index) => (
            <Pressable key={index} onPress={() => onSelect(emoji)} style={styles.emojiButton}>
              <Image source={emoji} style={styles.emoji} contentFit="contain" />
            </Pressable>
          ))}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContent: {
    height: '30%',
    width: '100%',
    backgroundColor: '#25292e',
    borderTopRightRadius: 18,
    borderTopLeftRadius: 18,
    position: 'absolute',
    bottom: 0,
  },
  titleContainer: {
    height: '16%',
    backgroundColor: '#464C55',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: '#fff',
    fontSize: 16,
  },
  close: {
    color: '#fff',
    fontSize: 20,
  },
  emojiList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
    gap: 12,
  },
  emojiButton: {
    width: 64,
    height: 64,
  },
  emoji: {
    width: '100%',
    height: '100%',
  },
});