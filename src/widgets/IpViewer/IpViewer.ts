import "./IpViewer.css";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";

export function IpViewer(): string {
    return `
        <div class="ip-viewer">
            <button id="get-ip-btn">Показать мой IP</button>
            <div id="result"></div>
        </div>
    `;
}

export function initIpViewer(): void {
    const button = document.querySelector<HTMLButtonElement>("#get-ip-btn");
    const result = document.querySelector<HTMLDivElement>("#result");
    if (!button || !result) return;

    button.addEventListener("click", async () => {
        result.innerHTML = Spinner();
        try {
            const ip = await getIpApi();
            result.textContent = `Ваш IP: ${ip}`;
        } catch (error) {
            result.textContent = "Не удалось получить IP. Попробуйте позже.";
        }
    });
}