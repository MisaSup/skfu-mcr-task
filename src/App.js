import { Header } from "./widgets/Header.js";
import { Footer } from "./widgets/Footer.js";
import { Home } from "./pages/Home.js";
export function App() {
  return Header({}) + "<main>" + Home({}) + "</main>" + Footer({});
}
