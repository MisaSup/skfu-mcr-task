import { App } from './App';
import { initIpViewer } from './widgets/IpViewer/IpViewer';

const appRoot = document.querySelector<HTMLDivElement>('#app');

if (appRoot) {
  appRoot.innerHTML = App({});
  initIpViewer(appRoot);
}