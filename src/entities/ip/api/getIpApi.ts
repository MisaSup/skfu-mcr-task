export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json", {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const payload: unknown = await response.json();
  if (
    !payload ||
    typeof payload !== "object" ||
    !("ip" in payload) ||
    typeof payload.ip !== "string" ||
    !payload.ip.trim()
  )
    throw new Error("Invalid response");
  return payload.ip.trim();
}
