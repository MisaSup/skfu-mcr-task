import App from "./App.js";

const render = () => {
    const appRoot = document.querySelector("#app");
    if (!appRoot) {
        throw new Error("#app root element not found");
    }
    appRoot.innerHTML = App();
};

window.onload = render;
