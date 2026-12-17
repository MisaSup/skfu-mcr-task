import type { Component } from "../../shared/lib/components/types";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import "./IpViewer.css";

export interface IpViewerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
}

const STATE_CLASSES = ["is-loading", "is-success", "is-error"] as const;

export const IpViewer: Component<IpViewerProps> = (props) => {
  const title = props?.title ?? "Мой IP-адрес";
  const subtitle =
    props?.subtitle ??
    "Нажми на кнопку, чтобы асинхронно получить свой текущий IP через ipify.";
  const buttonText = props?.buttonText ?? "Показать мой IP";

  return `
    <section class="ip-viewer">
      <div>
        <h1 class="ip-viewer__title">${title}</h1>
        <p class="ip-viewer__subtitle">${subtitle}</p>
      </div>
      <button type="button" class="ip-viewer__button" data-role="fetch-ip">
        ${buttonText}
      </button>
      <div class="ip-viewer__result" data-role="ip-result">
        Здесь появится твой IP-адрес
      </div>
    </section>
  `;
};

export function initIpViewer(root: ParentNode): void {
  const button = root.querySelector<HTMLButtonElement>('[data-role="fetch-ip"]');
  const result = root.querySelector<HTMLDivElement>('[data-role="ip-result"]');

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async (): Promise<void> => {
    button.disabled = true;
    result.classList.remove(...STATE_CLASSES);
    result.classList.add("is-loading");
    result.innerHTML = Spinner({ label: "Получаем IP-адрес..." });

    try {
      const ip = await getIpApi();
      result.classList.remove(...STATE_CLASSES);
      result.classList.add("is-success");
      result.textContent = ip;
    } catch {
      result.classList.remove(...STATE_CLASSES);
      result.classList.add("is-error");
      result.textContent =
        "Не удалось загрузить IP-адрес. Проверь подключение к интернету и попробуй снова.";
    } finally {
      button.disabled = false;
    }
  });
}