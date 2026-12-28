import "./IpViewer.css";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import type { Component } from "../../shared/lib/components/types";

export const IpViewer: Component = () => {
  return `
    <section class="ip-viewer">
      <h1 class="ip-viewer__title">Мой IP-адрес</h1>
      <button class="ip-viewer__button" id="load-ip-btn" type="button">
        Показать мой IP
      </button>
      <div class="ip-viewer__result" id="ip-result" aria-live="polite"></div>
    </section>
  `;
};

export function initIpViewer(): void {
  const button = document.querySelector<HTMLButtonElement>("#load-ip-btn");
  const result = document.querySelector<HTMLDivElement>("#ip-result");

  if (!button || !result) return;

  button.addEventListener("click", async () => {
    // Loading
    button.disabled = true;
    result.classList.remove("ip-viewer__result--error");
    result.classList.add("ip-viewer__result--loading");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();

      // Success
      result.classList.remove("ip-viewer__result--loading");
      result.classList.add("ip-viewer__result--success");
      result.textContent = ip;
    } catch {
      // Error
      result.classList.remove("ip-viewer__result--loading");
      result.classList.add("ip-viewer__result--error");
      result.textContent =
        "Не удалось получить IP-адрес. Проверьте подключение и попробуйте ещё раз.";
    } finally {
      button.disabled = false;
    }
  });
}