import "./styles.css";
import { App } from "./App";
import { connect } from "./widgets/IpViewer/IpViewer";
const app = document.querySelector<HTMLElement>("#app");
if (app) {
  app.innerHTML = App({});
  connect(app);
}
