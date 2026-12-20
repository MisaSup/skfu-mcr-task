import App from "./App";
import Spinner from "./shared/ui/Spinner/Spinner";
import { getIpApi } from "./entities/ip/api/getIpApi";

const setupIpViewer = (root: Element) => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLDivElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner({});
    button.disabled = true;

    try {
      const data = await getIpApi();
      result.textContent = data.ip;
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Ошибка: не удалось загрузить IP";
    } finally {
      button.disabled = false;
    }
  });
};

const render = () => {
  const appRoot = document.querySelector("#app");

  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App({});
  setupIpViewer(appRoot);
};

window.onload = render;
