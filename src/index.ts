import { App, mountApp } from "./App";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  root.innerHTML = App();
  mountApp(root);
}