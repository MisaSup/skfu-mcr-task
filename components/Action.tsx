import { Pressable, Text, StyleSheet } from "react-native";
export type Props = { label: string; onPress: () => void };
export default function Action({ label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, { opacity: pressed ? 0.7 : 1 }]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 18,
    paddingVertical: 13,
    backgroundColor: "#ffd33d",
    borderRadius: 14,
  },
  label: { fontSize: 16, fontWeight: "600", color: "#202530" },
});
