interface IpApiPayload {
  ip: string;
}

const IPIFY_ENDPOINT = 'https://api.ipify.org?format=json';

export async function getIpApi(): Promise<string> {
  const response = await fetch(IPIFY_ENDPOINT);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data: IpApiPayload = await response.json();

  if (typeof data.ip !== 'string' || !data.ip.trim()) {
    throw new Error('Empty IP payload');
  }

  return data.ip;
}
