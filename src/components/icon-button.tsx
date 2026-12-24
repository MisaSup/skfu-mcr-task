import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];

interface ActionIconButtonProps {
  iconName: MaterialIconName;
  caption: string;
  onPress: () => void;
}

export function ActionIconButton({ iconName, caption, onPress }: ActionIconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
    >
      <MaterialIcons name={iconName} size={24} color="#f3f4f6" />
      <Text style={styles.caption}>{caption}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minWidth: 68,
  },
  pressed: {
    opacity: 0.7,
  },
  caption: {
    color: '#e5e7eb',
    fontSize: 13,
    fontWeight: '500',
  },
});
