interface IpifyResponse {
  ip: string;
}

export async function getIpApi(): Promise<string> {
  const response = await fetch("https://ipify.org");


  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data: IpifyResponse = await response.json();

  if (!data.ip) {
    throw new Error("Пустой ответ от сервера");
  }

  return data.ip;
}
