interface IpifyResponse {
  ip: string;
}
export const getIpApi = async (): Promise<string> => {
  const response = await fetch("https://api.ipify.org?format=json");
  const data: IpifyResponse = await response.json();
  return data.ip;
};