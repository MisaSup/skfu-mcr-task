import type { Component } from "../../shared/lib/components/types";
import Spinner from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import "./IpViewer.css";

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

export default IpViewer;

export function initIpViewer(): void {
    const button = document.querySelector<HTMLButtonElement>("[data-ip-show]");
    const result = document.querySelector<HTMLDivElement>("[data-ip-result]");

    if (!button || !result) return;

    button.addEventListener("click", async () => {
        result.classList.remove("ip-viewer__result_error", "ip-viewer__result_success");
        result.classList.add("ip-viewer__result_loading");
        result.innerHTML = Spinner({});
        button.disabled = true;

        try {
            const ip = await getIpApi();
            result.classList.remove("ip-viewer__result_loading");
            result.classList.add("ip-viewer__result_success");
            result.textContent = ip;
        } catch (error) {
            result.classList.remove("ip-viewer__result_loading");
            result.classList.add("ip-viewer__result_error");
            const message = error instanceof Error ? error.message : "Неизвестная ошибка";
            result.textContent = `Ошибка: ${message}`;
        } finally {
            button.disabled = false;
        }
    });
}