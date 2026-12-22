import { IpViewer, initIpViewer } from "./widgets/IpViewer/IpViewer";

export const App = (): string => `
  <h1>Мой IP</h1>
  ${IpViewer()}
`;

export function initApp(): void {
  initIpViewer();
}