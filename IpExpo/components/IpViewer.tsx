import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { getIpApi } from "../entities/ip/api/getIpApi";
import Spinner from "./Spinner";

type Status = "idle" | "loading" | "success" | "error";

export default function IpViewer() {
  const [status, setStatus] = useState<Status>("idle");
  const [ip, setIp] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onPress = async () => {
    setStatus("loading");
    setIp(null);
    setError(null);

    try {
      const result = await getIpApi();
      setIp(result);
      setStatus("success");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Неизвестная ошибка";
      setError(`Не удалось получить IP: ${message}`);
      setStatus("error");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мой IP</Text>

      <View style={styles.result}>
        {status === "loading" && <Spinner />}
        {status === "success" && ip && <Text style={styles.ip}>{ip}</Text>}
        {status === "error" && error && <Text style={styles.error}>{error}</Text>}
        {status === "idle" && (
          <Text style={styles.hint}>Нажмите кнопку, чтобы узнать IP</Text>
        )}
      </View>

      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 24 },
  result: { minHeight: 80, alignItems: "center", justifyContent: "center", marginBottom: 24 },
  ip: { fontSize: 22, fontWeight: "600", color: "#1a73e8" },
  error: { fontSize: 16, color: "#d93025", textAlign: "center" },
  hint: { fontSize: 16, color: "#888" },
  button: { backgroundColor: "#007bff", paddingVertical: 14, paddingHorizontal: 24, borderRadius: 10 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});