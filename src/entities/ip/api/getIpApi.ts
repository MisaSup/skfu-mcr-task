interface IpifyResponse {
    ip: string;
}

export async function getIpApi(): Promise<string> {
    const response = await fetch("https://api.ipify.org?format=json");

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const data = (await response.json()) as IpifyResponse;
    return data.ip;
}