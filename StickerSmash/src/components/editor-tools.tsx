import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = { saving: boolean; onReset: () => void; onAdd: () => void; onSave: () => void };

export default function EditorTools({ saving, onReset, onAdd, onSave }: Props) {
  return (
    <View style={styles.row}>
      <Pressable disabled={saving} accessibilityRole="button" style={styles.tool} onPress={onReset}>
        <SymbolView name={{ ios: 'arrow.counterclockwise', android: 'refresh', web: 'refresh' }}
          size={24} tintColor="#fff" />
        <Text style={styles.label}>Reset</Text>
      </Pressable>
      <Pressable disabled={saving} accessibilityRole="button" accessibilityLabel="Add sticker"
        style={styles.add} onPress={onAdd}>
        <SymbolView name={{ ios: 'plus', android: 'add', web: 'add' }}
          size={38} tintColor="#25292e" />
      </Pressable>
      <Pressable disabled={saving} accessibilityRole="button" style={styles.tool} onPress={onSave}>
        <SymbolView name={{ ios: 'square.and.arrow.down', android: 'download', web: 'download' }}
          size={24} tintColor="#fff" />
        <Text style={styles.label}>{saving ? 'Saving…' : 'Save'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  tool: { width: 70, alignItems: 'center', gap: 6, paddingVertical: 8 },
  label: { color: '#fff', fontSize: 15 },
  add: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: '#ffd33d',
    alignItems: 'center', justifyContent: 'center',
  },
});
