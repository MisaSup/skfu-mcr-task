import "./IpViewer.css";
import type { Component } from "../../shared/lib/components/types";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";

export interface IpViewerProps {
  title?: string;
}

export const IpViewer: Component<IpViewerProps> = ({
  title = "Проверка IP-адреса",
} = {}) => {
  return `
    <section class="ip-viewer">
      <h1 class="ip-viewer__title">${title}</h1>
      <button type="button" class="ip-viewer__button" id="show-ip-btn">
        Показать мой IP
      </button>
      <div class="ip-viewer__result" id="ip-result"></div>
    </section>
  `;
};

export function mountIpViewer(root: ParentNode): void {
  const button = root.querySelector<HTMLButtonElement>("#show-ip-btn");
  const result = root.querySelector<HTMLDivElement>("#ip-result");

  if (!button || !result) return;

  button.addEventListener("click", async () => {
    button.disabled = true;
    button.classList.add("ip-viewer__button--loading");
    result.className = "ip-viewer__result ip-viewer__result--loading";
    result.innerHTML = Spinner({ text: "Получаем IP..." });

    try {
      const ip = await getIpApi();

      result.className = "ip-viewer__result ip-viewer__result--success";
      result.textContent = `Ваш IP: ${ip}`;
    } catch (error) {
      result.className = "ip-viewer__result ip-viewer__result--error";
      const message =
        error instanceof Error
          ? error.message
          : "Произошла ошибка при получении IP";
      result.textContent = `Ошибка: ${message}`;
    } finally {
      button.disabled = false;
      button.classList.remove("ip-viewer__button--loading");
    }
  });
}