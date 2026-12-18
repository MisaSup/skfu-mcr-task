import { Spinner } from '../../shared/ui/Spinner/Spinner';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import './IpViewer.css';

export function IpViewer(): string {
  return `
    <div class="ip-viewer">
      <h1>Мой IP-адрес</h1>
      <button class="ip-viewer__button" id="ip-button" type="button">
        Показать мой IP
      </button>
      <div class="ip-viewer__result" id="ip-result"></div>
    </div>
  `;
}

export function initIpViewer(): void {
  const button = document.querySelector<HTMLButtonElement>('#ip-button');
  const result = document.querySelector<HTMLDivElement>('#ip-result');

  if (!button || !result) return;

  button.addEventListener('click', async () => {
    button.disabled = true;
    result.classList.remove('ip-viewer__error');
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();
      result.textContent = `Ваш IP: ${ip}`;
    } catch {
      result.textContent = 'Не удалось загрузить IP. Попробуйте позже.';
      result.classList.add('ip-viewer__error');
    } finally {
      button.disabled = false;
    }
  });
}
