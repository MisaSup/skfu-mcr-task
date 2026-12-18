import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

const icons = [
  require('../assets/images/emoji1.png'),
  require('../assets/images/emoji2.png'),
  require('../assets/images/emoji3.png'),
  require('../assets/images/emoji4.png'),
  require('../assets/images/emoji5.png'),
  require('../assets/images/emoji6.png')
];

type Props = { close: () => void; select: (icon: number) => void };

export default function EmojiPicker({ close, select }: Props) {
  return (
    <Modal transparent animationType="slide" onRequestClose={close}>
      <Pressable style={styles.shade} onPress={close} />
      <View style={styles.sheet}>
        <Text style={{ color: 'white', fontSize: 18 }}>Выбери наклейку</Text>
        <View style={styles.list}>
          {icons.map((icon, i) => (
            <Pressable key={i} accessibilityLabel={`Наклейка ${i + 1}`} onPress={() => select(icon)}>
              <Image source={icon} style={{ width: 60, height: 60 }} />
            </Pressable>
          ))}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  shade: { flex: 1, backgroundColor: '#0006' },
  sheet: { padding: 26, paddingBottom: 44, backgroundColor: '#343a42', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  list: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginTop: 20 }
});
