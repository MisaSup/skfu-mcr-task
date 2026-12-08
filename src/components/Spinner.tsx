import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function Spinner() {
  return (
    <View style={styles.container} accessibilityLabel="Загрузка">
      <ActivityIndicator size="large" color="#2563eb" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 8, alignItems: "center", justifyContent: "center" },
});
