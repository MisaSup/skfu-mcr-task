import { View, Text, StyleSheet } from "react-native";
export default function Welcome() {
  return (
    <View style={styles.screen}>
      <Text style={styles.tag}>СКФУ • ПМИ-б-о-25-1</Text>
      <Text style={styles.name}>Привет, Вадим!</Text>
      <Text>Мой первый экран в Expo</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 30,
    justifyContent: "center",
    backgroundColor: "#edf6fc",
  },
  tag: { color: "#00577b", fontWeight: "bold" },
  name: { fontSize: 34, marginVertical: 14, fontWeight: "800" },
});
