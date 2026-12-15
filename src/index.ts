import { getIpApi } from "./entities/ip/api/getIpApi";
import Spinner from "./shared/ui/Spinner/Spinner";
import "../public/styles.css";
import App from "./App";

const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();
    try {
      result.textContent = await getIpApi();
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Не удалось получить IP. Проверьте соединение и повторите попытку.";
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

window.onload = render;
