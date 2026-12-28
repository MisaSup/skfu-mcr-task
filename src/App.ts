import { IpViewer, initIpViewer } from "./widgets/IpViewer/IpViewer";
import type { Component } from "./shared/lib/components/types";

export const App: Component = () => {
  return `
    <main class="app">
      ${IpViewer()}
    </main>
  `;
};

export function initApp(): void {
  initIpViewer();
}