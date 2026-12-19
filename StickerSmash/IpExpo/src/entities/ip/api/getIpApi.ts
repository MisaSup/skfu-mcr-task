const IPIFY_URL = "https://api.ipify.org?format=json";


interface IpifyResponse {
  ip: string;
}


export async function getIpApi(): Promise<string> {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`ipify ответил со статусом ${response.status}`);
  }

  const data = (await response.json()) as IpifyResponse;
  return data.ip;
}