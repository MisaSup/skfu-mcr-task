import "./IpViewer.css";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import type { Component } from "../../shared/lib/components/types";
export const IpViewer: Component = () =>
  '<main><h1>Мой IP</h1><output aria-live="polite">Адрес ещё не запрошен</output><button>Показать мой IP</button></main>';
export function bindViewer(): void {
  const button = document.querySelector("button"),
    result = document.querySelector("output");
  if (!button || !result) return;
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("error");
    result.innerHTML = Spinner();
    try {
      result.textContent = await getIpApi();
    } catch {
      result.classList.add("error");
      result.textContent = "Не удалось узнать IP. Попробуйте ещё раз.";
    } finally {
      button.disabled = false;
    }
  });
}
