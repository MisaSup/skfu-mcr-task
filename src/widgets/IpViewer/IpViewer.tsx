import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";

type Status = "idle" | "loading" | "success" | "error";

export function IpViewer() {
  const [status, setStatus] = useState<Status>("idle");
  const [ip, setIp] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleFetchIp = async () => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const result = await getIpApi();
      setIp(result);
      setStatus("success");
    } catch {
      setErrorMessage("Не удалось получить IP-адрес. Проверьте подключение к интернету.");
      setStatus("error");
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Mortis Club • IP Scanner</Text>
      <Text style={styles.subtitle}>Узнай свой текущий публичный IPv4-адрес</Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          status === "loading" && styles.buttonDisabled,
          pressed && status !== "loading" && styles.buttonPressed,
        ]}
        onPress={handleFetchIp}
        disabled={status === "loading"}
      >
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>

      <View
        style={[
          styles.resultBox,
          status === "success" && styles.resultSuccess,
          status === "error" && styles.resultError,
        ]}
      >
        {status === "idle" && <Text style={styles.idleText}>Нажмите на кнопку выше</Text>}
        {status === "loading" && <Spinner />}
        {status === "success" && <Text style={styles.successText}>{ip}</Text>}
        {status === "error" && <Text style={styles.errorText}>{errorMessage}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#1e1b2e",
    borderWidth: 1,
    borderColor: "#352f4d",
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#e9d5ff",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#a59ec4",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#7e22ce",
    borderRadius: 10,
    alignItems: "center",
  },
  buttonPressed: {
    backgroundColor: "#9333ea",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  resultBox: {
    width: "100%",
    marginTop: 20,
    minHeight: 54,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#14121d",
    justifyContent: "center",
    alignItems: "center",
  },
  resultSuccess: {
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.35)",
  },
  resultError: {
    borderWidth: 1,
    borderColor: "rgba(248, 113, 113, 0.35)",
  },
  idleText: {
    color: "#c4b5fd",
    fontSize: 15,
    fontWeight: "500",
  },
  successText: {
    color: "#4ade80",
    fontSize: 18,
    fontWeight: "700",
  },
  errorText: {
    color: "#f87171",
    fontSize: 14,
    textAlign: "center",
  },
});
