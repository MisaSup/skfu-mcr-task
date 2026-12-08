import type { Component } from "../../shared/lib/components/types";
import Spinner from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";

const RESULT_CLASS = "ip-viewer__result";
const STATE_CLASSES = [
  `${RESULT_CLASS}_loading`,
  `${RESULT_CLASS}_success`,
  `${RESULT_CLASS}_error`,
] as const;

const ERROR_MESSAGE =
  "Не удалось получить IP-адрес. Проверьте подключение к интернету и попробуйте ещё раз.";

type ViewState = "loading" | "success" | "error";

const IpViewer: Component = () => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result>
        IP ещё не загружен
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        Показать мой IP
      </button>
    </section>
  `;
};

/** Переключает состояние области результата: classList + textContent / innerHTML. */
const setState = (result: HTMLElement, state: ViewState, text = ""): void => {
  result.classList.remove(...STATE_CLASSES);
  result.classList.add(`${RESULT_CLASS}_${state}`);

  if (state === "loading") {
    result.innerHTML = Spinner();
    return;
  }

  result.textContent = text;
};

/** Вешает обработчик клика. Вызывать после того, как разметка IpViewer попала в DOM. */
export const setupIpViewer = (root: ParentNode): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    setState(result, "loading");

    try {
      const ip = await getIpApi();
      setState(result, "success", ip);
    } catch {
      setState(result, "error", ERROR_MESSAGE);
    } finally {
      button.disabled = false;
    }
  });
};

export default IpViewer;
