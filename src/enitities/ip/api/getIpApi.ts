export interface IpResponse {
  ip: string;
}

export async function getIpApi(): Promise<IpResponse> {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }
  return response.json() as Promise<IpResponse>;
}