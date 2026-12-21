const IPIFY_URL = "https://api.ipify.org?format=json";

interface IpifyResponse {
  ip: string;
}

export const getIpApi = async (): Promise<string> => {
  const response: Response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`Не удалось получить IP: статус ${response.status}`);
  }

  const data = (await response.json()) as IpifyResponse;

  if (typeof data.ip !== "string" || data.ip.trim() === "") {
    throw new Error("API вернул некорректный IP-адрес");
  }

  return data.ip;
};
