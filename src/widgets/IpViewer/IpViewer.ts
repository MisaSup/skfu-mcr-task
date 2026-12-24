import "./IpViewer.css";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import { Spinner } from "../../shared/ui/Spinner/Spinner";

export type IpViewerState =
  | { status: "loading" }
  | { status: "success"; ip: string }
  | { status: "error"; message: string };

export class IpViewer {
  private readonly container: HTMLElement;
  private state: IpViewerState = { status: "loading" };

  constructor(container: HTMLElement) {
    this.container = container;
  }

  public async mount(): Promise<void> {
    this.setState({ status: "loading" });

    try {
      const ip = await getIpApi();
      this.setState({ status: "success", ip });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Не удалось определить IP-адрес";
      this.setState({ status: "error", message });
    }
  }

  private setState(nextState: IpViewerState): void {
    this.state = nextState;
    this.render();
  }

  private render(): void {
    if (this.state.status === "loading") {
      this.container.innerHTML = `
        <div class="ip-viewer ip-viewer--loading">
          ${Spinner({ label: "Определяем IP-адрес..." })}
          <span>Определяем IP-адрес...</span>
        </div>
      `;
      return;
    }

    if (this.state.status === "error") {
      this.container.innerHTML = `
        <div class="ip-viewer ip-viewer--error">
          <p class="ip-viewer__title">Ошибка</p>
          <p class="ip-viewer__message">${this.escapeHtml(this.state.message)}</p>
          <button type="button" class="ip-viewer__retry">Повторить</button>
        </div>
      `;

      const retryBtn = this.container.querySelector<HTMLButtonElement>(".ip-viewer__retry");
      retryBtn?.addEventListener("click", () => {
        void this.mount();
      });
      return;
    }

    this.container.innerHTML = `
      <div class="ip-viewer ip-viewer--success">
        <span class="ip-viewer__label">Ваш IP:</span>
        <strong class="ip-viewer__value">${this.escapeHtml(this.state.ip)}</strong>
      </div>
    `;
  }

  private escapeHtml(value: string): string {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
}
