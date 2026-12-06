import { IpViewer } from "./widgets/IpViewer/IpViewer";
export const App = (): string => {
  return `
    <main class="app">
      <h1>Мой IP</h1>
      ${IpViewer()}
    </main>
  `;
};