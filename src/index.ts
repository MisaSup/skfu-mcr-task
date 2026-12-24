import { App } from "./app/App";

const root = document.getElementById("root") ?? document.body;
const app = new App(root);

void app.mount();
