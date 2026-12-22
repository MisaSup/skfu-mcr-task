import { getIp } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";

export const IpViewer = (): string => `
  <div class="ip-viewer">
    <button id="load-ip-btn">Показать мой IP</button>
    <div id="ip-result"></div>
  </div>
`;

export function initIpViewer(): void {
  const btn = document.querySelector<HTMLButtonElement>("#load-ip-btn");
  const result = document.querySelector<HTMLDivElement>("#ip-result");
  if (!btn || !result) return;

  btn.addEventListener("click", async () => {
    result.classList.add("loading");
    result.innerHTML = Spinner();

    try {
      const ip = await getIp();
      result.classList.remove("loading");
      result.classList.add("success");
      result.textContent = `Ваш IP: ${ip}`;
    } catch {
      result.classList.remove("loading");
      result.classList.add("error");
      result.textContent = "Не удалось загрузить IP. Попробуйте позже.";
    }
  });
}