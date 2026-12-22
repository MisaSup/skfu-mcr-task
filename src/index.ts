import "./shared/ui/Spinner/Spinner.css";
import "./widgets/IpViewer/IpViewer.css";
import { App, initApp } from "./App";

const root = document.querySelector<HTMLDivElement>("#app");
if (root) {
  root.innerHTML = App();
  initApp();
}