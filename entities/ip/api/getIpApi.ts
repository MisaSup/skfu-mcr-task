export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) throw new Error("HTTP " + response.status);
  const data: unknown = await response.json();
  if (
    !data ||
    typeof data !== "object" ||
    !("ip" in data) ||
    typeof data.ip !== "string" ||
    !data.ip.trim()
  ) {
    throw new Error("Некорректный ответ ipify");
  }
  return data.ip;
}
