export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) throw new Error("Ошибка сервера");

  const data = await response.json();
  if (typeof data?.ip !== "string" || !data.ip.trim()) {
    throw new Error("Нет адреса в ответе");
  }
  return data.ip;
}
