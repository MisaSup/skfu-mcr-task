interface IpifyResponse {
  ip: string;
}

export const getIpApi = async (): Promise<string> => {
  const response = await fetch("https://ipify.org");

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data: IpifyResponse = await response.json();
  return data.ip;
};
