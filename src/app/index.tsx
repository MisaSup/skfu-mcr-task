import { View, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { IpViewer } from "../widgets/IpViewer/IpViewer";

export default function Index() {
  return (
    <View style={styles.container}>
      <IpViewer />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#14121d",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
});
