import "../public/styles.css";
import App from "./App";
import { getIpApi } from "./entities/ip/api/getIpApi";
import Spinner from "./shared/ui/Spinner/Spinner";

const ERROR_MESSAGE =
  "Не удалось загрузить IP-адрес. Проверьте подключение к интернету и попробуйте ещё раз.";

const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async (): Promise<void> => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.classList.add("ip-viewer__result_loading");
    result.innerHTML = Spinner();

    try {
      const ip: string = await getIpApi();
      result.classList.remove("ip-viewer__result_loading");
      result.textContent = ip;
    } catch {
      result.classList.remove("ip-viewer__result_loading");
      result.classList.add("ip-viewer__result_error");
      result.textContent = ERROR_MESSAGE;
    } finally {
      button.disabled = false;
    }
  });
};

const render = (): void => {
  const appRoot = document.querySelector<HTMLElement>("#app");

  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App();
  setupIpViewer(appRoot);
};

window.addEventListener("DOMContentLoaded", render);
