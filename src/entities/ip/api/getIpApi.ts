interface IpResponse {
  ip: string;
}

const IPIFY_URL = "https://api.ipify.org?format=json";

export const getIpApi = async (): Promise<string> => {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data: IpResponse = await response.json();

  if (typeof data.ip !== "string" || !data.ip) {
    throw new Error("Invalid response payload");
  }

  return data.ip;
};
