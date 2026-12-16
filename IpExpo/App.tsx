import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import IpViewer from "./components/IpViewer";

export default function App() {
  return (
    <View style={styles.container}>
      <IpViewer />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});