import "./IpViewer.css";
import { Component } from "../../shared/lib/components/types";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";

export const IpViewer: Component = () => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result>
        IP здесь ещё не загружался
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        Показать мой IP
      </button>
    </section>
  `;
};

export const setupIpViewer = (root: ParentNode): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLDivElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();
      result.textContent = ip;
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Произошла ошибка при загрузке IP";
    } finally {
      button.disabled = false;
    }
  });
};

export default IpViewer;
