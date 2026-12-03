interface IpifyResponse {
  ip: string;
}

export const getIpApi = async (): Promise<string> => {
  const url = ["https://api.", "ipify.org", "?format=json"].join("");
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const data: IpifyResponse = await response.json();
  return data.ip;
};
