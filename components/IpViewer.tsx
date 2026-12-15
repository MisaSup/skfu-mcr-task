import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Spinner from "./Spinner";
import { getIpApi } from "../entities/ip/api/getIpApi";
type State =
  { status: "idle" | "loading" | "error" } | { status: "success"; ip: string };
export default function IpViewer() {
  const [state, setState] = useState<State>({ status: "idle" });
  async function load() {
    setState({ status: "loading" });
    try {
      setState({ status: "success", ip: await getIpApi() });
    } catch {
      setState({ status: "error" });
    }
  }
  const loading = state.status === "loading";
  return (
    <>
      <View style={styles.card} accessibilityLiveRegion="polite">
        {loading ? (
          <Spinner />
        ) : (
          <Text
            selectable
            style={[styles.text, state.status === "error" && styles.error]}
          >
            {state.status === "success"
              ? state.ip
              : state.status === "error"
                ? "Не удалось получить IP. Проверьте соединение и попробуйте ещё раз."
                : "IP ещё не загружен"}
          </Text>
        )}
      </View>
      <Pressable
        onPress={load}
        disabled={loading}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          (loading || pressed) && styles.dim,
        ]}
      >
        <Text style={styles.label}>Показать мой IP</Text>
      </Pressable>
    </>
  );
}
const styles = StyleSheet.create({
  card: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    borderRadius: 18,
    backgroundColor: "#1e293b",
  },
  text: { textAlign: "center", fontSize: 21, color: "white" },
  error: { color: "#fdba74" },
  button: {
    alignItems: "center",
    padding: 18,
    backgroundColor: "#fb923c",
    borderRadius: 16,
  },
  label: { color: "#0f172a", fontSize: 18, fontWeight: "600" },
  dim: { opacity: 0.65 },
});
