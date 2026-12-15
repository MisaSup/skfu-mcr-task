import { createRoot } from "react-dom/client";
import App from "./App.js";
const root = document.querySelector("#app");
if (!root) throw new Error("Не найден #app");
createRoot(root).render(<App />);
