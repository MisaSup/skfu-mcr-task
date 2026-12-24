import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, View } from 'react-native';

interface AddStickerButtonProps {
  onPress: () => void;
}

export function AddStickerButton({ onPress }: AddStickerButtonProps) {
  return (
    <View style={styles.ring}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Добавить стикер"
        onPress={onPress}
        style={({ pressed }) => [styles.circle, pressed && styles.circlePressed]}
      >
        <MaterialIcons name="add" size={36} color="#1f2328" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    width: 82,
    height: 82,
    marginHorizontal: 40,
    borderRadius: 41,
    borderWidth: 3.5,
    borderColor: '#f5c542',
    padding: 4,
  },
  circle: {
    flex: 1,
    borderRadius: 38,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circlePressed: {
    opacity: 0.85,
  },
});
