import { Layout } from "./widgets/Layout.js";
import { Home } from "./pages/Home.js";
export const App = (): string => Layout({ children: Home({}) });
