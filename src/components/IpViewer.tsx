import { Pressable, StyleSheet, Text, View } from "react-native";
import Spinner from "./Spinner";

interface IpViewerProps {
  ip: string | null;
  isLoading: boolean;
  error: string | null;
  onFetchIp: () => void;
}

export default function IpViewer({ ip, isLoading, error, onFetchIp }: IpViewerProps) {
  return (
    <View style={styles.card}>
      <View style={styles.resultBox}>
        {isLoading ? (
          <Spinner />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <Text style={ip ? styles.ipText : styles.placeholderText}>
            {ip ?? "IP ещё не загружен"}
          </Text>
        )}
      </View>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, isLoading && styles.buttonDisabled]}
        onPress={onFetchIp}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>Показать мой IP</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: "100%", maxWidth: 360, backgroundColor: "#ffffff", borderRadius: 16, padding: 24, alignItems: "center", shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 },
  resultBox: { minHeight: 56, justifyContent: "center", alignItems: "center", marginBottom: 20, width: "100%" },
  placeholderText: { fontSize: 16, color: "#64748b", textAlign: "center" },
  ipText: { fontSize: 24, fontWeight: "700", color: "#0f172a", textAlign: "center" },
  errorText: { fontSize: 15, color: "#dc2626", textAlign: "center" },
  button: { backgroundColor: "#2563eb", paddingVertical: 14, paddingHorizontal: 24, borderRadius: 12, width: "100%", alignItems: "center" },
  buttonPressed: { opacity: 0.85 },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});
