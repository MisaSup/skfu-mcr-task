const IPIFY_URL = "https://api.ipify.org?format=json";

/** Формат ответа ipify: { "ip": "176.52.83.148" } */
interface IpifyResponse {
  ip: string;
}

/**
 * Загружает IP-адрес пользователя из ipify.
 * Возвращает уже разобранные данные (data.ip), а не сырой Response.
 * Если сеть недоступна или сервер ответил не 2xx — бросает Error.
 */
export async function getIpApi(): Promise<string> {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`ipify ответил со статусом ${response.status}`);
  }

  const data = (await response.json()) as IpifyResponse;
  return data.ip;
}
