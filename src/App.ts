import type { Component } from "./shared/lib/components/types";
import { IpViewer, mountIpViewer } from "./widgets/IpViewer/IpViewer";

export const App: Component = () => {
  return `
    <main class="app">
      ${IpViewer({ title: "Узнать свой IP-адрес" })}
    </main>
  `;
};

export function mountApp(root: ParentNode): void {
  mountIpViewer(root);
}