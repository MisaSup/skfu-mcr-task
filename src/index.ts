import "./styles.css";
import { App } from "./App";
import { bindViewer } from "./widgets/IpViewer/IpViewer";
const root = document.querySelector("#app");
if (root) {
  root.innerHTML = App({});
  bindViewer();
}
