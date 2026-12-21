import { BottomSheet, RNHostView } from '@expo/ui';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = { isVisible: boolean; onClose: () => void; children: ReactNode };

export default function EmojiPicker({ isVisible, onClose, children }: Props) {
  return (
    <BottomSheet isPresented={isVisible} onDismiss={onClose}
      snapPoints={['half', 'full']} containerColor="#25292e">
      <RNHostView>
        <View style={styles.panel}>
          <View style={styles.header}>
            <Text style={styles.title}>Choose a sticker</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Close"
              onPress={onClose} hitSlop={10}>
              <Text style={styles.close}>×</Text>
            </Pressable>
          </View>
          {children}
        </View>
      </RNHostView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  panel: { width: '100%', maxWidth: 380, alignSelf: 'center', backgroundColor: '#25292e' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 10,
  },
  title: { color: '#fff', fontWeight: '600', fontSize: 18 },
  close: { fontSize: 28, color: '#ffd33d' },
});
