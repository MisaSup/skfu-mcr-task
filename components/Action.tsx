import { Pressable, Text } from "react-native";
export type Props = { label: string; onPress: () => void };
export default function Action({ label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: pressed ? "white" : "#9be6da",
        borderRadius: 16,
        padding: 14,
        minWidth: 112,
        alignItems: "center",
      })}
    >
      <Text style={{ fontWeight: "bold" }}>{label}</Text>
    </Pressable>
  );
}
