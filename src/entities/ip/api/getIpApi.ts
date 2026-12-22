export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) throw Error("IP service unavailable");
  const data: { ip?: unknown } = await response.json();
  if (typeof data.ip !== "string" || !data.ip)
    throw Error("Invalid IP response");
  return data.ip;
}
