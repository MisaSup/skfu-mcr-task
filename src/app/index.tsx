import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import IpViewer from "@/components/IpViewer";
import { getIpApi } from "@/entities/ip/api/getIpApi";

export default function Index() {
  const [ip, setIp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleShowIp = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const fetchedIp = await getIpApi();
      setIp(fetchedIp);
    } catch {
      setIp(null);
      setError("Не удалось получить IP-адрес. Проверьте подключение к интернету.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мой IP</Text>
      <IpViewer ip={ip} isLoading={isLoading} error={error} onFetchIp={handleShowIp} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "700", color: "#0f172a", marginBottom: 24 },
});
