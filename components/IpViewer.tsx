import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Spinner from "./Spinner";
import { getIpApi } from "../entities/ip/api/getIpApi";
export default function IpViewer() {
  const [loading, setLoading] = useState(false),
    [result, setResult] = useState("Адрес ещё не запрошен");
  async function load() {
    setLoading(true);
    try {
      setResult(await getIpApi());
    } catch {
      setResult("Не удалось узнать IP. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <View style={styles.page}>
      <View style={styles.panel}>
        <Text style={styles.title}>Мой IP</Text>
        <View style={styles.result}>
          {loading ? (
            <Spinner />
          ) : (
            <Text accessibilityLiveRegion="polite" style={styles.value}>
              {result}
            </Text>
          )}
        </View>
        <Pressable
          accessibilityRole="button"
          disabled={loading}
          onPress={load}
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed || loading ? 0.6 : 1 },
          ]}
        >
          <Text style={styles.label}>Показать мой IP</Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121721",
    padding: 20,
  },
  panel: {
    padding: 24,
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#242d3e",
    borderRadius: 24,
  },
  title: {
    fontSize: 32,
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  result: { minHeight: 108, justifyContent: "center" },
  value: { textAlign: "center", color: "white", fontSize: 18 },
  button: { padding: 16, borderRadius: 12, backgroundColor: "#c7fc63" },
  label: { fontSize: 18, textAlign: "center", color: "#121721" },
});
