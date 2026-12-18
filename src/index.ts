import "../public/styles.css";
import App from "./App";
import { initApp } from "./App";

const render = (): void => {
    const appRoot = document.querySelector<HTMLDivElement>("#app");

    if (!appRoot) {
        return;
    }

    appRoot.innerHTML = App({});
    initApp();
};

window.onload = render;