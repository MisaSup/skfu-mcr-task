import { App } from "./App";
import { initIpViewer } from "./widgets/IpViewer/IpViewer";

const root = document.getElementById("app");

if (!root) {
  throw new Error("Root element not found");
}

root.innerHTML = App();

initIpViewer();
