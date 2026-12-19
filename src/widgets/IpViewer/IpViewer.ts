import './IpViewer.css';
import { Component } from '../../shared/lib/components/types';
import { Spinner } from '../../shared/ui/Spinner/Spinner';
import { getIpApi } from '../../entities/ip/api/getIpApi';

export const IpViewer: Component = () => {
  return `
    <section class="ip-card">
      <h1 class="ip-title">Ваш IP-адрес</h1>
      <div class="ip-result" id="ip-result">Нажмите кнопку ниже</div>
      <button class="ip-btn" id="fetch-ip-btn" type="button">Узнать IP</button>
    </section>
  `;
};

export function initIpViewer(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>('#fetch-ip-btn');
  const resultBox = root.querySelector<HTMLDivElement>('#ip-result');

  if (!button || !resultBox) return;

  button.addEventListener('click', async () => {
    button.disabled = true;
    resultBox.classList.remove('is-success', 'is-error');
    resultBox.innerHTML = Spinner({});

    try {
      const ip = await getIpApi();
      resultBox.classList.add('is-success');
      resultBox.textContent = ip;
    } catch (error) {
      resultBox.classList.add('is-error');
      resultBox.textContent =
        error instanceof Error
          ? `Не удалось получить IP: ${error.message}`
          : 'Произошла ошибка при загрузке данных';
    } finally {
      button.disabled = false;
    }
  });
}