import "../public/styles.css";
import App from "./App";
import { getIpApi } from "./entities/ip/api/getIpApi";
import Spinner from "./shared/ui/Spinner/Spinner";

const setResultState = (
  result: HTMLElement,
  state: "loading" | "success" | "error"
): void => {
  result.classList.remove(
    "ip-viewer__result_loading",
    "ip-viewer__result_success",
    "ip-viewer__result_error"
  );
  result.classList.add(`ip-viewer__result_${state}`);
};

const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    setResultState(result, "loading");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();
      setResultState(result, "success");
      result.textContent = ip;
    } catch {
      setResultState(result, "error");
      result.textContent =
        "Не удалось загрузить IP-адрес. Проверьте соединение и попробуйте снова.";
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
