import "./IpViewer.css";
import type { Component } from "../../shared/lib/components/types";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";
export const IpViewer: Component = () =>
  '<output aria-live="polite">Здесь появится ваш внешний IP</output><button>Показать мой IP</button>';
export function connect(root: HTMLElement): void {
  const output = root.querySelector("output"),
    trigger = root.querySelector("button");
  if (!output || !trigger) throw Error("Missing controls");
  trigger.addEventListener("click", async () => {
    trigger.disabled = true;
    output.classList.remove("failed");
    output.innerHTML = Spinner();
    try {
      output.textContent = await getIpApi();
    } catch {
      output.textContent = "Не удалось получить адрес. Проверьте сеть.";
      output.classList.add("failed");
    } finally {
      trigger.disabled = false;
    }
  });
}
