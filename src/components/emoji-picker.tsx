import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { PropsWithChildren } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

interface StickerSheetProps extends PropsWithChildren {
  visible: boolean;
  onDismiss: () => void;
}

export function StickerSheet({ visible, onDismiss, children }: StickerSheetProps) {
  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onDismiss}>
      <View style={styles.sheet}>
        <View style={styles.header}>
          <Text style={styles.heading}>Выберите стикер</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Закрыть панель"
            onPress={onDismiss}
          >
            <MaterialIcons name="close" size={22} color="#f9fafb" />
          </Pressable>
        </View>
        {children}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '28%',
    backgroundColor: '#1f2328',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderColor: '#374151',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#2d333b',
  },
  heading: {
    color: '#f9fafb',
    fontSize: 16,
    fontWeight: '600',
  },
});
