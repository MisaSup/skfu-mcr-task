import { Text, View, Pressable, StyleSheet } from "react-native";
import { useState } from "react";
import Spinner from "./Spinner";
import { getIpApi } from "../entities/ip/api/getIpApi";
type Status =
  { state: "ready" | "error" | "success"; text: string } | { state: "loading" };
export default function IpViewer() {
  const [status, set] = useState<Status>({
    state: "ready",
    text: "Здесь появится ваш внешний IP",
  });
  async function refresh() {
    set({ state: "loading" });
    try {
      const ip = await getIpApi();
      set({ state: "success", text: ip });
    } catch {
      set({
        state: "error",
        text: "Нет ответа. Проверьте сеть и повторите запрос.",
      });
    }
  }
  return (
    <View style={s.body}>
      <View style={s.card}>
        <Text style={s.tag}>СЕТЬ / IPIFY</Text>
        <Text style={s.title}>Мой IP</Text>
        <View style={s.output}>
          {status.state === "loading" ? (
            <Spinner />
          ) : (
            <Text
              selectable
              accessibilityLiveRegion="polite"
              style={{
                fontSize: 20,
                color: status.state === "error" ? "#ad2814" : "#193042",
              }}
            >
              {status.text}
            </Text>
          )}
        </View>
        <Pressable
          disabled={status.state === "loading"}
          accessibilityRole="button"
          onPress={refresh}
          style={s.button}
        >
          <Text style={s.label}>Показать мой IP</Text>
        </Pressable>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e4f3f6",
    padding: 18,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    padding: 26,
    borderRadius: 18,
    backgroundColor: "white",
  },
  title: { fontSize: 38, fontWeight: "800", color: "#193042" },
  tag: { color: "#006b75", letterSpacing: 2 },
  output: { minHeight: 110, justifyContent: "center" },
  button: { backgroundColor: "#006b75", padding: 18, borderRadius: 14 },
  label: {
    color: "white",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
  },
});
