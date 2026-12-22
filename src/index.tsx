import { createRoot } from "react-dom/client";
import App from "./App";
const root = document.querySelector("#app");
if (!root) throw Error("Missing app");
createRoot(root).render(<App />);
