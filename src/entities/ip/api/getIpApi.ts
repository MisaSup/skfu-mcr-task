export async function getIp(): Promise<string> {
  const res = await fetch("https://api.ipify.org?format=json");
  if (!res.ok) throw new Error("Ошибка сети");
  const data = await res.json();
  return data.ip;
}