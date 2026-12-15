import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import IpViewer from "../components/IpViewer";
export default function Home() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.page}>
        <Text style={styles.title}>Мой IP</Text>
        <IpViewer />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0f172a" },
  page: {
    width: "100%",
    maxWidth: 480,
    flex: 1,
    alignSelf: "center",
    padding: 22,
    gap: 20,
  },
  title: { color: "#f8fafc", fontWeight: "700", fontSize: 32 },
});
