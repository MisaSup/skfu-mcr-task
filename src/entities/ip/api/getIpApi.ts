export interface IpifyResponse {
  ip: string;
}

export async function getIpApi(): Promise<string> {
  try {
    const response = await fetch("https://api.ipify.org?format=json");

    if (!response.ok) {
      throw new Error(`Не удалось получить IP (код ${response.status})`);
    }

    const data = (await response.json()) as IpifyResponse;
    if (!data.ip) {
      throw new Error("Сервер не вернул IP-адрес");
    }
    return data.ip;
  } catch {
    // Резервный публичный API, если ipify заблокирован браузером/сетью
    try {
      const fallback = await fetch("https://ipwho.is/");
      if (!fallback.ok) {
        throw new Error("Сервис определения IP недоступен");
      }
      const data = (await fallback.json()) as { ip?: string };
      if (!data.ip) {
        throw new Error("Не удалось определить IP-адрес");
      }
      return data.ip;
    } catch {
      throw new Error(
        "Не удалось подключиться к сервису определения IP. Отключите блокировщик или проверьте сеть."
      );
    }
  }
}