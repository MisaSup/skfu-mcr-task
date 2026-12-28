export interface IpResponse {
  ip: string;
}

export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = (await response.json()) as IpResponse;
  return data.ip;
}