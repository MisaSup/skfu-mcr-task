export interface IpResponse {
  ip: string;
}

export const getIpApi = async (): Promise<IpResponse> => {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as IpResponse;
};
