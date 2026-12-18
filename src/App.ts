import { IpViewer, initIpViewer } from './widgets/IpViewer/IpViewer';

export function App(): string {
  return `
    <main>
      ${IpViewer()}
    </main>
  `;
}

export function initApp(): void {
  initIpViewer();
}
