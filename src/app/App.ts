import { IpViewer } from "../widgets/IpViewer/IpViewer";

export class App {
  private readonly root: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  public async mount(): Promise<void> {
    this.root.innerHTML = `
      <main class="app">
        <h1 class="app__title">IP Viewer</h1>
        <div id="ip-viewer-container"></div>
      </main>
    `;

    const container = this.root.querySelector<HTMLElement>("#ip-viewer-container");
    if (!container) {
      throw new Error("Не найден контейнер #ip-viewer-container");
    }

    const viewer = new IpViewer(container);
    await viewer.mount();
  }
}
