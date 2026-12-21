import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text } from 'react-native';

import type { ButtonProps } from './button-props';

export default function Button({ theme, label, onPress }: ButtonProps) {
  const primary = theme === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.control, primary && styles.accent, pressed && styles.pressed]}>
      {primary && (
        <SymbolView name={{ web: 'image', android: 'image', ios: 'photo' }}
          size={20} tintColor="#25292e" />
      )}
      <Text style={[styles.label, primary && styles.dark]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  control: {
    width: '100%', minHeight: 54, padding: 12, borderRadius: 28,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
  },
  label: { fontSize: 16, color: '#fff', fontWeight: '600' },
  accent: { backgroundColor: '#ffd33d' },
  dark: { color: '#25292e' },
  pressed: { opacity: 0.75 },
});
