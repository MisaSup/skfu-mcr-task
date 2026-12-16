export type IpResponse = {
  ip: string;
};

export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }

  const data: IpResponse = await response.json();

  if (!data.ip) {
    throw new Error("Не удалось получить IP-адрес");
  }

  return data.ip;
}