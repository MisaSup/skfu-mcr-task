import type { Component } from "./shared/lib/components/types";
import { IpViewer } from "./widgets/IpViewer/IpViewer";

export const App: Component = () => {
  return `
    <main class="app-container">
      ${IpViewer()}
    </main>
  `;
};