type IpResponse = {
  ip: string;
};

const IP_API_URL = 'https://api.ipify.org?format=json';

export const getIpApi = async (): Promise<string> => {
  const response = await fetch(IP_API_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data: IpResponse = await response.json();
  return data.ip;
};
