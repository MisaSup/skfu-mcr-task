import { Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image source={require("@/assets/images/icon.png")} style={styles.image} />
      <Text style={styles.title}>StickerSmash</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20 },
  image: { width: 150, height: 150 },
  title: { fontSize: 24, fontWeight: "bold" },
});