import "../public/styles.css";
import { App } from "./App";
import { getIpApi } from "./entities/ip/api/getIpApi";
import { Spinner } from "./shared/ui/Spinner/Spinner";

const setup = () => {
  const root = document.querySelector("#app");
  if (!root) return;
  root.innerHTML = App();

  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");
  if (!button || !result) return;

  button.addEventListener("click", async () => {
    result.innerHTML = Spinner();
    try {
      const ip = await getIpApi();
      result.textContent = `Ваш IP: ${ip}`;
    } catch (e) {
      result.textContent = "Ошибка загрузки";
    }
  });
};
window.onload = setup;