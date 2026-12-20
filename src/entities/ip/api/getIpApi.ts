export type IpResponse = {
    ip: string;
};

export const getIpApi = async (): Promise<IpResponse> => {
    const response = await fetch("https://api.ipify.org?format=json");
    if (!response.ok) {
        throw new Error("Не удалось загрузить IP");
    }
    const data = (await response.json()) as IpResponse;
    return data;
};
