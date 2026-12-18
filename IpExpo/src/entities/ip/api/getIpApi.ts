type IpifyResponse = {
  ip: string;
};

const IPIFY_URL = 'https://api.ipify.org?format=json';

export async function getIpApi(): Promise<string> {
  let response: Response;

  try {
    response = await fetch(IPIFY_URL);
  } catch {
    throw new Error(
      'Не удалось получить IP. Проверьте подключение к интернету и попробуйте снова.'
    );
  }

  if (!response.ok) {
    throw new Error(`Ошибка сервера (HTTP ${response.status}). Попробуйте ещё раз.`);
  }

  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new Error('Сервер вернул некорректный ответ.');
  }

  if (
    typeof data !== 'object' ||
    data === null ||
    !('ip' in data) ||
    typeof (data as IpifyResponse).ip !== 'string' ||
    (data as IpifyResponse).ip.trim() === ''
  ) {
    throw new Error('Сервер вернул неожиданный формат ответа.');
  }

  return (data as IpifyResponse).ip;
}